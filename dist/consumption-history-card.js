/* Consumption History Card 1.1.0 – erzeugt mit build.py, bitte in src/ ändern */
/* Erstellt mit Unterstützung von Claude (KI-Assistent von Anthropic), Code überwiegend KI-generiert. */
(() => {
const VERSION = "1.1.0";
const I18N = {};
I18N.de = {
  "type_year_start": "Jahresanfang",
  "type_quarter_start": "Quartalsanfang",
  "type_month_start": "Monatsanfang",
  "type_week_start": "Wochenanfang",
  "type_day_start": "Tagesanfang",
  "type_yearly": "Jährlicher Stichtag",
  "type_date": "Festes Datum",
  "type_ago": "Zeitraum zurück",
  "ago": "Vor {span}",
  "years_one": "{n} Jahr",
  "years_other": "{n} Jahren",
  "months_one": "{n} Monat",
  "months_other": "{n} Monaten",
  "weeks_one": "{n} Woche",
  "weeks_other": "{n} Wochen",
  "days_one": "{n} Tag",
  "days_other": "{n} Tagen",
  "manual": "manuell",
  "no_value": "kein Wert",
  "loading": "lädt …",
  "unavailable": "nicht verfügbar",
  "entity_missing": "Entität nicht gefunden: {entity}",
  "no_entities": "Noch keine Entität ausgewählt.",
  "edit": "Wert eintragen",
  "value": "Wert",
  "auto_value": "Aufgezeichneter Wert: {value}",
  "no_auto_value": "Kein aufgezeichneter Wert vorhanden.",
  "save": "Speichern",
  "cancel": "Abbrechen",
  "delete": "Löschen",
  "invalid_number": "Bitte eine gültige Zahl eingeben.",
  "save_failed": "Speichern fehlgeschlagen.",
  "editor_title": "Titel",
  "editor_entities": "Entitäten",
  "editor_references": "Stichtage",
  "editor_show_percent": "Veränderung in Prozent anzeigen",
  "editor_editable": "Manuelle Eingabe erlauben",
  "editor_language": "Sprache (leer = automatisch)",
  "editor_entity": "Entität",
  "editor_name": "Name",
  "editor_icon": "Symbol",
  "editor_decimals": "Nachkommastellen",
  "editor_use_sum": "Zählerwechsel/Reset berücksichtigen",
  "editor_type": "Art",
  "editor_date": "Datum (JJJJ-MM-TT oder MM-TT)",
  "editor_offset": "Perioden zurück",
  "editor_years": "Jahre zurück",
  "editor_months": "Monate zurück",
  "editor_weeks": "Wochen zurück",
  "editor_days": "Tage zurück",
  "editor_meter_number": "Zählernummer",
  "meter_number": "Zähler-Nr. {number}"
};

I18N.en = {
  "type_year_start": "Start of year",
  "type_quarter_start": "Start of quarter",
  "type_month_start": "Start of month",
  "type_week_start": "Start of week",
  "type_day_start": "Start of day",
  "type_yearly": "Annual reference day",
  "type_date": "Fixed date",
  "type_ago": "Period ago",
  "ago": "{span} ago",
  "years_one": "{n} year",
  "years_other": "{n} years",
  "months_one": "{n} month",
  "months_other": "{n} months",
  "weeks_one": "{n} week",
  "weeks_other": "{n} weeks",
  "days_one": "{n} day",
  "days_other": "{n} days",
  "manual": "manual",
  "no_value": "no value",
  "loading": "loading …",
  "unavailable": "unavailable",
  "entity_missing": "Entity not found: {entity}",
  "no_entities": "No entity selected yet.",
  "edit": "Enter value",
  "value": "Value",
  "auto_value": "Recorded value: {value}",
  "no_auto_value": "No recorded value available.",
  "save": "Save",
  "cancel": "Cancel",
  "delete": "Delete",
  "invalid_number": "Please enter a valid number.",
  "save_failed": "Saving failed.",
  "editor_title": "Title",
  "editor_entities": "Entities",
  "editor_references": "Reference dates",
  "editor_show_percent": "Show change in percent",
  "editor_editable": "Allow manual entry",
  "editor_language": "Language (empty = automatic)",
  "editor_entity": "Entity",
  "editor_name": "Name",
  "editor_icon": "Icon",
  "editor_decimals": "Decimal places",
  "editor_use_sum": "Handle meter resets",
  "editor_type": "Type",
  "editor_date": "Date (YYYY-MM-DD or MM-DD)",
  "editor_offset": "Periods back",
  "editor_years": "Years back",
  "editor_months": "Months back",
  "editor_weeks": "Weeks back",
  "editor_days": "Days back",
  "editor_meter_number": "Meter number",
  "meter_number": "Meter no. {number}"
};

I18N.fr = {
  "type_year_start": "Début d'année",
  "type_quarter_start": "Début de trimestre",
  "type_month_start": "Début du mois",
  "type_week_start": "Début de semaine",
  "type_day_start": "Début de journée",
  "type_yearly": "Échéance annuelle",
  "type_date": "Date fixe",
  "type_ago": "Période écoulée",
  "ago": "Il y a {span}",
  "years_one": "{n} an",
  "years_other": "{n} ans",
  "months_one": "{n} mois",
  "months_other": "{n} mois",
  "weeks_one": "{n} semaine",
  "weeks_other": "{n} semaines",
  "days_one": "{n} jour",
  "days_other": "{n} jours",
  "manual": "manuel",
  "no_value": "aucune valeur",
  "loading": "chargement …",
  "unavailable": "indisponible",
  "entity_missing": "Entité introuvable : {entity}",
  "no_entities": "Aucune entité sélectionnée.",
  "edit": "Saisir une valeur",
  "value": "Valeur",
  "auto_value": "Valeur enregistrée : {value}",
  "no_auto_value": "Aucune valeur enregistrée.",
  "save": "Enregistrer",
  "cancel": "Annuler",
  "delete": "Supprimer",
  "invalid_number": "Veuillez saisir un nombre valide.",
  "save_failed": "Échec de l'enregistrement.",
  "editor_title": "Titre",
  "editor_entities": "Entités",
  "editor_references": "Dates de référence",
  "editor_show_percent": "Afficher l'évolution en pourcentage",
  "editor_editable": "Autoriser la saisie manuelle",
  "editor_language": "Langue (vide = automatique)",
  "editor_entity": "Entité",
  "editor_name": "Nom",
  "editor_icon": "Icône",
  "editor_decimals": "Décimales",
  "editor_use_sum": "Gérer les remises à zéro",
  "editor_type": "Type",
  "editor_date": "Date (AAAA-MM-JJ ou MM-JJ)",
  "editor_offset": "Périodes en arrière",
  "editor_years": "Années en arrière",
  "editor_months": "Mois en arrière",
  "editor_weeks": "Semaines en arrière",
  "editor_days": "Jours en arrière",
  "editor_meter_number": "Numéro de compteur",
  "meter_number": "Compteur n° {number}"
};

const CARD = "consumption-history-card";
const STORE_KEY = "consumption_history_card";
const LANGS = Object.keys(I18N);
const TYPES = ["year_start", "quarter_start", "month_start", "week_start", "day_start", "yearly", "date", "ago"];
const HOUR = 3600000;
const REFRESH_MS = 15 * 60000;

/* ---------- translations (src/i18n) ---------- */
function pickLang(hass, override) {
  const raw = override || hass?.locale?.language || hass?.language || navigator.language || "en";
  const code = String(raw).slice(0, 2).toLowerCase();
  return LANGS.includes(code) ? code : "en";
}
const uiLang = () => pickLang(document.querySelector("home-assistant")?.hass);
function translate(lang, key, vars = {}) {
  const text = I18N[lang]?.[key] ?? I18N.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
}
/* ---------- dates ---------- */
const pad = (n) => String(n).padStart(2, "0");
const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const makeDate = (y, m, d) => { const x = new Date(y, m, d); x.setFullYear(x.getFullYear()); return x; };

function parseDate(value) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(value ?? "").trim());
  if (!m) return null;
  const d = makeDate(+m[1], +m[2] - 1, +m[3]);
  return d.getMonth() === +m[2] - 1 ? d : null;
}
function parseMonthDay(value) {
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(String(value ?? "").trim());
  if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < 1 || +m[2] > 31) return null;
  return { month: +m[1] - 1, day: +m[2] };
}
function shiftMonths(date, months) {
  const first = makeDate(date.getFullYear(), date.getMonth() - months, 1);
  const last = makeDate(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return makeDate(first.getFullYear(), first.getMonth(), Math.min(date.getDate(), last));
}
/** Resolve a reference definition to local midnight of the reference day. */
function resolveDate(ref, now = new Date()) {
  const y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
  const off = Number(ref.offset) || 0;
  switch (ref.type) {
    case "year_start": return makeDate(y - off, 0, 1);
    case "quarter_start": return makeDate(y, Math.floor(m / 3) * 3 - 3 * off, 1);
    case "month_start": return makeDate(y, m - off, 1);
    case "week_start": return makeDate(y, m, d - ((now.getDay() + 6) % 7) - 7 * off);
    case "day_start": return makeDate(y, m, d - off);
    case "date": return parseDate(ref.date);
    case "yearly": {
      const md = parseMonthDay(ref.date);
      if (!md) return null;
      const year = makeDate(y, md.month, md.day) > now ? y - 1 : y;
      return makeDate(year - off, md.month, md.day);
    }
    case "ago": {
      const base = shiftMonths(makeDate(y, m, d), 12 * (Number(ref.years) || 0) + (Number(ref.months) || 0));
      base.setDate(base.getDate() - 7 * (Number(ref.weeks) || 0) - (Number(ref.days) || 0));
      return base;
    }
    default: return null;
  }
}

/* ---------- numbers ---------- */
const toNumber = (v) => (v === null || v === undefined || String(v).trim() === "" ? null : Number.isFinite(Number(v)) ? Number(v) : null);

function parseInput(text, decimalSep) {
  let s = String(text).replace(/[\s'’]/g, "");
  const comma = s.lastIndexOf(","), dot = s.lastIndexOf(".");
  if (comma >= 0 && dot >= 0) s = comma > dot ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (decimalSep === "," && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  else s = s.replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const STYLES = `
        .content { padding: 0 16px 12px; }
        ha-card > .content:first-child { padding-top: 12px; }
        section + section { border-top: 1px solid var(--divider-color); margin-top: 8px; padding-top: 8px; }
        .head { display: flex; align-items: center; gap: 12px; cursor: pointer; padding: 4px 0; }
        .head ha-icon { color: var(--state-icon-color); }
        .name { flex: 1; font-weight: 500; }
        .current { font-size: 1.5em; white-space: nowrap; }
        .row { display: grid; grid-template-columns: minmax(0,1fr) auto minmax(7em,auto) 28px; gap: 10px; align-items: center; padding: 5px 0; }
        .num { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .sub { color: var(--secondary-text-color); font-size: .85em; }
        .warn { color: var(--warning-color, #c77700); }
        button { font: inherit; cursor: pointer; border-radius: 6px; border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); padding: 6px 12px; }
        button.edit { border: 0; padding: 0; width: 28px; height: 28px; color: var(--secondary-text-color); }
        dialog { border: 0; border-radius: 12px; padding: 20px; width: min(320px, 85vw); background: var(--card-background-color, #fff); color: var(--primary-text-color); box-shadow: 0 8px 32px rgba(0,0,0,.4); }
        dialog::backdrop { background: rgba(0,0,0,.5); }
        dialog input { box-sizing: border-box; width: 100%; font: inherit; padding: 8px; margin: 10px 0 4px; background: transparent; color: inherit; border: 1px solid var(--divider-color); border-radius: 6px; }
        .actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 12px; }
        @media (max-width: 380px) { .row { grid-template-columns: minmax(0,1fr) auto 28px; } .row .refvalue { grid-column: 1; grid-row: 2; text-align: left; } .row .change { grid-column: 2; grid-row: 1 / span 2; } .row .edit { grid-column: 3; grid-row: 1 / span 2; } }
`;

/* ---------- visual editor ---------- */
function configForm() {
  const t = (key) => translate(uiLang(), key);
  const num = { number: { mode: "box", step: 1, min: 0 } };
  const field = (key, selector, required = false) => ({ label: t(`editor_${key}`), selector, required });
  return {
    schema: [
      { name: "title", selector: { text: {} } },
      { name: "entities", selector: { object: { multiple: true, label_field: "entity", description_field: "name", fields: {
        entity: field("entity", { entity: { domain: ["sensor", "input_number", "number", "counter"] } }, true),
        name: field("name", { text: {} }),
        meter_number: field("meter_number", { text: {} }),
        icon: field("icon", { icon: {} }),
        decimals: field("decimals", { number: { mode: "box", min: 0, max: 6, step: 1 } }),
        use_sum: field("use_sum", { boolean: {} }),
      } } } },
      { name: "references", selector: { object: { multiple: true, label_field: "type", description_field: "name", fields: {
        type: field("type", { select: { mode: "dropdown", options: TYPES.map((v) => ({ value: v, label: t(`type_${v}`) })) } }, true),
        name: field("name", { text: {} }),
        date: field("date", { text: {} }),
        offset: field("offset", num),
        years: field("years", num),
        months: field("months", num),
        weeks: field("weeks", num),
        days: field("days", num),
      } } } },
      { name: "show_percent", selector: { boolean: {} } },
      { name: "editable", selector: { boolean: {} } },
      { name: "language", selector: { select: { mode: "dropdown", options: LANGS.map((v) => ({ value: v, label: v.toUpperCase() })) } } },
    ],
    computeLabel: (schema) => t(`editor_${schema.name}`),
  };
}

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

})();
