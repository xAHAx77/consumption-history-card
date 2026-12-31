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
