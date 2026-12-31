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
