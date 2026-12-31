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
