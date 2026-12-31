/* ---------- card ---------- */
class ConsumptionHistoryCard extends HTMLElement {
  static getStubConfig(hass) {
    const found = Object.keys(hass?.states || {}).find((id) =>
      id.startsWith("sensor.") && ["energy", "water", "gas"].includes(hass.states[id].attributes.device_class));
    return {
      entities: found ? [{ entity: found }] : [],
      references: [{ type: "year_start" }, { type: "quarter_start" }, { type: "month_start" }],
    };
  }

  static getConfigForm() { return configForm(); }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._auto = {};     // entity|day -> {value, sum, source}
    this._sumNow = {};
    this._manual = {};   // entity|day -> number (entered in the card)
    this._onStore = () => this._loadManual();
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    const entities = (config.entities || (config.entity ? [config.entity] : []))
      .map((e) => (typeof e === "string" ? { entity: e } : { ...e }))
      .filter((e) => e.entity);
    const references = config.references || ConsumptionHistoryCard.getStubConfig().references;
    for (const ref of [...references, ...entities.flatMap((e) => e.references || [])]) {
      if (!TYPES.includes(ref.type)) throw new Error(`Unknown reference type: ${ref.type}`);
      if (ref.type === "date" && !parseDate(ref.date)) throw new Error(`Reference "date" needs date: "YYYY-MM-DD" (got ${ref.date})`);
      if (ref.type === "yearly" && !parseMonthDay(ref.date)) throw new Error(`Reference "yearly" needs date: "MM-DD" (got ${ref.date})`);
    }
    this._config = { show_percent: true, editable: true, tolerance_days: 2, ...config, entities, references };
    this._auto = {};
    this._signature = null;
    this._shell();
    if (this._hass) this.hass = this._hass;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const lang = pickLang(hass, this._config.language);
    if (lang !== this._lang) {
      this._lang = lang;
      this._render(true);
    }
    if (!this._manualLoaded) { this._manualLoaded = true; this._loadManual(); }
    this._refresh();
    this._render();
  }

  connectedCallback() {
    window.addEventListener(`${CARD}-store`, this._onStore);
    // also picks up day changes and new statistics while nothing else changes
    this._timer = setInterval(() => { this._refresh(); this._render(); }, 60000);
    if (this._hass) { this._loadManual(); this._refresh(); this._render(true); }
  }

  disconnectedCallback() {
    window.removeEventListener(`${CARD}-store`, this._onStore);
    clearInterval(this._timer);
  }

  getCardSize() {
    const c = this._config;
    return c ? 1 + c.entities.reduce((n, e) => n + 1 + (e.references || c.references).length, 0) : 3;
  }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }

  /* ----- data ----- */
  _rows(item) {
    return (item.references || this._config.references).map((ref) => {
      const date = resolveDate(ref);
      return { ref, date, key: `${item.entity}|${dayKey(date)}` };
    });
  }

  async _refresh() {
    if (!this._hass || this._loading) return;
    const items = this._config.entities;
    const signature = JSON.stringify(items.map((i) => [i.entity, i.use_sum, this._rows(i).map((r) => r.key)]));
    if (signature === this._signature && Date.now() - this._loadedAt < REFRESH_MS) return;
    this._loading = true;
    const config = this._config;
    const auto = {}, sumNow = {};
    try {
      await Promise.all(items.map(async (item) => {
        if (item.use_sum) sumNow[item.entity] = (await this._statistic(item.entity, new Date(), "5minute"))?.sum ?? null;
        await Promise.all(this._rows(item).map(async (row) => {
          auto[row.key] = await this._lookup(item.entity, row.date);
        }));
      }));
    } finally {
      this._loading = false;
    }
    if (config !== this._config) return this._refresh(); // config changed meanwhile
    this._auto = auto;
    this._sumNow = sumNow;
    this._signature = signature;
    this._loadedAt = Date.now();
    this._render(true);
  }

  /** Last statistics row that is complete at `at`. */
  async _statistic(entity, at, period = "hour") {
    const length = period === "hour" ? HOUR : 5 * 60000;
    try {
      const res = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(at.getTime() - this._config.tolerance_days * 24 * HOUR).toISOString(),
        end_time: at.toISOString(),
        statistic_ids: [entity],
        period,
        types: ["state", "sum", "mean"],
      });
      const list = (res?.[entity] || []).filter((r) => new Date(r.start).getTime() + length <= at.getTime());
      for (let i = list.length - 1; i >= 0; i--) {
        const value = toNumber(list[i].state) ?? toNumber(list[i].mean);
        if (value !== null) return { value, sum: toNumber(list[i].sum), source: "statistics" };
      }
    } catch (err) {
      console.warn(`${CARD}: statistics for ${entity}`, err);
    }
    return null;
  }

  async _lookup(entity, date) {
    if (date > new Date()) return null;
    const stat = await this._statistic(entity, date);
    if (stat) return stat;
    // fallback: raw history (only as far back as the recorder keeps it)
    try {
      const res = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(date.getTime() - this._config.tolerance_days * 24 * HOUR).toISOString(),
        end_time: date.toISOString(),
        entity_ids: [entity],
        minimal_response: true,
        no_attributes: true,
      });
      const list = res?.[entity] || [];
      for (let i = list.length - 1; i >= 0; i--) {
        const value = toNumber(list[i].s);
        if (value !== null) return { value, sum: null, source: "history" };
      }
    } catch (err) {
      console.warn(`${CARD}: history for ${entity}`, err);
    }
    return null;
  }

  async _readStore() {
    const res = await this._hass.callWS({ type: "frontend/get_user_data", key: STORE_KEY });
    return res?.value || {};
  }
  async _loadManual() {
    if (!this._hass) return;
    try {
      this._manual = await this._readStore();
      this._render(true);
    } catch (err) {
      console.warn(`${CARD}: cannot read manual values`, err);
    }
  }
  async _saveManual(key, value) {
    const data = await this._readStore(); // re-read so other entries are kept
    if (value === null) delete data[key]; else data[key] = value;
    await this._hass.callWS({ type: "frontend/set_user_data", key: STORE_KEY, value: data });
    this._manual = data;
    window.dispatchEvent(new CustomEvent(`${CARD}-store`));
  }

  /** Priority: entered in card > statistics > history > YAML */
  _reference(item, row) {
    const typed = toNumber(this._manual[row.key]);
    if (typed !== null) return { value: typed, source: "manual" };
    if (this._auto[row.key]) return this._auto[row.key];
    const yaml = toNumber(item.manual_values?.[row.key.split("|")[1]]);
    return yaml !== null ? { value: yaml, source: "yaml" } : null;
  }

  /* ----- view ----- */
  _t(key, vars) { return translate(this._lang, key, vars); }

  _locale() {
    return { comma_decimal: "en-US", decimal_comma: "de-DE", space_comma: "fr-FR" }[this._hass.locale?.number_format]
      || { de: "de-DE", en: "en-GB", fr: "fr-FR" }[this._lang];
  }
  _num(value, decimals, extra = {}) {
    return new Intl.NumberFormat(this._locale(), {
      minimumFractionDigits: decimals, maximumFractionDigits: decimals,
      useGrouping: this._hass.locale?.number_format !== "none", ...extra,
    }).format(value);
  }
  _decimals(item) { return item.decimals ?? this._config.decimals ?? 1; }
  _date(d) { return new Intl.DateTimeFormat({ de: "de-DE", en: "en-GB", fr: "fr-FR" }[this._lang], { dateStyle: "medium" }).format(d); }

  _label({ ref }) {
    if (ref.name) return ref.name;
    if (ref.type === "ago") {
      const parts = ["years", "months", "weeks", "days"].filter((u) => Number(ref[u]))
        .map((u) => this._t(`${u}_${Number(ref[u]) === 1 ? "one" : "other"}`, { n: ref[u] }));
      return parts.length ? this._t("ago", { span: parts.join(", ") }) : this._t("type_day_start");
    }
    const off = Number(ref.offset) || 0;
    return this._t(`type_${ref.type}`) + (off ? ` (−${off})` : "");
  }

  _shell() {
    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>
      <ha-card><div class="content"></div></ha-card>
      <dialog></dialog>`;
    if (this._config.title) this.shadowRoot.querySelector("ha-card").setAttribute("header", this._config.title);
    this._html = "";
    const content = this.shadowRoot.querySelector(".content");
    content.addEventListener("click", (ev) => {
      const edit = ev.target.closest("[data-edit]");
      if (edit) return this._openDialog(+edit.dataset.item, +edit.dataset.edit);
      const head = ev.target.closest("[data-entity]");
      if (head) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: head.dataset.entity }, bubbles: true, composed: true }));
    });
  }

  _render(force = false) {
    if (!this._hass || !this._config) return;
    const states = this._config.entities.map((i) => this._hass.states[i.entity]);
    const watch = JSON.stringify([states.map((s) => s?.state), this._hass.locale, new Date().toDateString()]);
    if (!force && watch === this._watch) return;
    this._watch = watch;
    const html = this._config.entities.length
      ? this._config.entities.map((item, i) => this._section(item, i)).join("")
      : `<p class="sub">${esc(this._t("no_entities"))}</p>`;
    if (html !== this._html) this.shadowRoot.querySelector(".content").innerHTML = this._html = html;
  }

  /** Optional meter number; YAML may deliver it as a number, so compare as text. */
  _meter(item) {
    const number = String(item.meter_number ?? "").trim();
    return number ? `<div class="sub">${esc(this._t("meter_number", { number }))}</div>` : "";
  }

  _section(item, index) {
    const state = this._hass.states[item.entity];
    if (!state) return `<section class="warn">${esc(this._t("entity_missing", { entity: item.entity }))}</section>`;
    const unit = state.attributes.unit_of_measurement || "";
    const decimals = this._decimals(item);
    const current = toNumber(state.state);
    const fmt = (v) => `${this._num(v, decimals)} ${esc(unit)}`;
    const rows = this._rows(item).map((row, r) => {
      const ref = this._reference(item, row);
      let change = `<span class="sub">–</span>`;
      if (ref && current !== null) {
        const bySum = item.use_sum && ref.sum != null && this._sumNow[item.entity] != null;
        const diff = bySum ? this._sumNow[item.entity] - ref.sum : current - ref.value;
        const base = bySum ? current - diff : ref.value;
        const sign = { signDisplay: "exceptZero" };
        const arrow = diff > 0 ? "▲" : diff < 0 ? "▼" : "●";
        change = `<div>${arrow} ${this._num(diff, decimals, sign)} ${esc(unit)}</div>`;
        if (this._config.show_percent && base !== 0)
          change += `<div class="sub">${this._num((diff / Math.abs(base)) * 100, 1, sign)} %</div>`;
      }
      const missing = this._loadedAt ? "no_value" : "loading";
      const refText = ref
        ? `<div>${fmt(ref.value)}</div>${["manual", "yaml"].includes(ref.source) ? `<div class="sub">${esc(this._t("manual"))}</div>` : ""}`
        : `<div class="sub">${esc(this._t(missing))}</div>`;
      const edit = this._config.editable
        ? `<button class="edit" data-item="${index}" data-edit="${r}" title="${esc(this._t("edit"))}" aria-label="${esc(this._t("edit"))}">✎</button>`
        : "<span></span>";
      return `<div class="row">
        <div><div>${esc(this._label(row))}</div><div class="sub">${esc(this._date(row.date))}</div></div>
        <div class="num refvalue">${refText}</div>
        <div class="num change">${change}</div>
        ${edit}
      </div>`;
    }).join("");
    const icon = item.icon || state.attributes.icon || { energy: "mdi:flash", water: "mdi:water", gas: "mdi:fire" }[state.attributes.device_class] || "mdi:counter";
    return `<section>
      <div class="head" data-entity="${esc(item.entity)}">
        <ha-icon icon="${esc(icon)}"></ha-icon>
        <div class="name">${esc(item.name || state.attributes.friendly_name || item.entity)}${this._meter(item)}</div>
        <div class="current">${current === null ? esc(this._t("unavailable")) : fmt(current)}</div>
      </div>${rows}</section>`;
  }

  _openDialog(itemIndex, rowIndex) {
    const item = this._config.entities[itemIndex];
    const row = this._rows(item)[rowIndex];
    const unit = this._hass.states[item.entity]?.attributes.unit_of_measurement || "";
    const decimalSep = this._num(1.5, 1).charAt(1);
    const stored = toNumber(this._manual[row.key]);
    const auto = this._auto[row.key];
    const dialog = this.shadowRoot.querySelector("dialog");
    dialog.innerHTML = `
      <form novalidate>
        <div class="name">${esc(this._label(row))}</div>
        <div class="sub">${esc(item.name || item.entity)} · ${esc(this._date(row.date))}</div>
        <input inputmode="decimal" aria-label="${esc(this._t("value"))}" placeholder="${esc(this._t("value"))} ${esc(unit)}"
          value="${stored === null ? "" : esc(this._num(stored, 0, { maximumFractionDigits: 6, useGrouping: false }))}">
        <div class="sub">${auto ? esc(this._t("auto_value", { value: `${this._num(auto.value, this._decimals(item))} ${unit}` })) : esc(this._t("no_auto_value"))}</div>
        <div class="warn" role="alert"></div>
        <div class="actions">
          ${stored === null ? "" : `<button type="button" data-action="delete">${esc(this._t("delete"))}</button>`}
          <button type="button" data-action="cancel">${esc(this._t("cancel"))}</button>
          <button type="submit">${esc(this._t("save"))}</button>
        </div>
      </form>`;
    const save = async (value) => {
      try {
        await this._saveManual(row.key, value);
        dialog.close();
      } catch (err) {
        console.error(`${CARD}: save failed`, err);
        dialog.querySelector(".warn").textContent = this._t("save_failed");
      }
    };
    dialog.querySelector("form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const value = parseInput(dialog.querySelector("input").value, decimalSep);
      if (value === null) dialog.querySelector(".warn").textContent = this._t("invalid_number");
      else save(value);
    });
    dialog.querySelector('[data-action="cancel"]').addEventListener("click", () => dialog.close());
    dialog.querySelector('[data-action="delete"]')?.addEventListener("click", () => save(null));
    dialog.showModal();
  }
}

customElements.define(CARD, ConsumptionHistoryCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD,
  name: "xAHAx · Consumption History Card",
  description: "Verbrauch mit Stichtagen · Consumption vs. reference dates · Consommation par dates de référence",
});
console.info(`${CARD} ${VERSION}`);
