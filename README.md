# Consumption History Card

**EN:** Home Assistant dashboard card comparing current meter readings with configurable reference dates, with manual entry for missing values (UI in DE/EN/FR).
**FR :** Carte Home Assistant comparant les relevés actuels à des dates de référence configurables, avec saisie manuelle (DE/EN/FR).

![Beispielansicht mit Testdaten](docs/screenshot.png)

Zeigt aktuelle Zähler-/Verbrauchswerte neben frei wählbaren Stichtagen, mit Veränderung absolut und in Prozent. Sprachen: Deutsch, Englisch, Französisch.

## Installation

### Über HACS (empfohlen)

1. HACS → ⋮ → **Benutzerdefinierte Repositories**
2. Repository `https://github.com/xAHAx77/consumption-history-card`, Typ **Dashboard**
3. „xAHAx Consumption History Card“ herunterladen und den Browser neu laden.

### Manuell

1. Den Inhalt von `dist/` nach `/config/www/consumption-history-card/` kopieren.
2. Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen
   - URL: `/local/consumption-history-card/consumption-history-card.js?v=1.1.0`
   - Typ: JavaScript-Modul
3. Gab es den Ordner `www` vorher nicht: Home Assistant neu starten. Danach den Browser neu laden.

## Beispiel

```yaml
type: custom:consumption-history-card
title: Verbrauch
entities:
  - entity: sensor.stromzaehler_gesamt      # an eigene Entität anpassen
    name: Strom
    meter_number: "1ESY1234567890"           # optional, in Anführungszeichen
    decimals: 1
    manual_values:                           # optional: greift nur, wenn nichts aufgezeichnet ist
      "2026-01-01": 12345.6
  - entity: sensor.wasserzaehler
    name: Wasser
    decimals: 3
references:
  - type: year_start
  - type: quarter_start
  - type: month_start
  - type: month_start
    offset: 1
    name: Anfang Vormonat
  - type: yearly
    date: "04-01"
    name: Abrechnungsbeginn
  - type: date
    date: "2025-06-15"
    name: Einzug
  - type: ago
    days: 7
```

## Stichtage

| `type` | Bedeutung | Zusatzangaben |
|---|---|---|
| `year_start`, `quarter_start`, `month_start`, `week_start`, `day_start` | Beginn der laufenden Periode | `offset`: Perioden zurück |
| `yearly` | jährlich wiederkehrender Tag (letzter vergangener) | `date: "MM-TT"`, `offset` |
| `date` | festes Datum | `date: "JJJJ-MM-TT"` |
| `ago` | Zeitraum vor heute | `years`, `months`, `weeks`, `days` |

Jeder Stichtag kann einen eigenen `name` haben. Eine Entität kann mit eigenem `references:` die gemeinsame Liste ersetzen. Gemeint ist immer 0:00 Uhr des Tages in der Zeitzone des Browsers.

## Optionen

| Option | Standard | Bedeutung |
|---|---|---|
| `title` | – | Überschrift |
| `meter_number` (je Entität) | – | Zählernummer, wird unter dem Namen angezeigt |
| `decimals` | 1 | Nachkommastellen (auch je Entität) |
| `show_percent` | true | Prozentwert anzeigen (bezogen auf den Stichtagswert) |
| `editable` | true | Stift zur manuellen Eingabe anzeigen |
| `tolerance_days` | 2 | So weit darf der gefundene Wert vor dem Stichtag liegen |
| `language` | automatisch | `de`, `en`, `fr` |
| `use_sum` (je Entität) | false | Veränderung aus der Statistik-Summe berechnen (Zählerwechsel, Resets) |

## Woher kommen die Werte?

Reihenfolge: **im Stift-Dialog eingetragen** → Langzeitstatistik → Verlauf (Recorder, normalerweise 10 Tage) → `manual_values` aus YAML.

- Langzeitstatistiken gibt es nur für Sensoren mit `state_class` (`total`, `total_increasing`, `measurement`).
- Im Dialog eingetragene Werte speichert Home Assistant **pro Benutzer** (auf allen Geräten desselben Benutzers sichtbar). Für alle Benutzer gemeinsam: `manual_values` verwenden.
- Ein manueller Wert gehört zu Entität + Datum. Zum neuen Monat gilt also ein neuer Stichtag, die alten Einträge bleiben gespeichert.
- Manuelle Werte in derselben Einheit wie die Entität eintragen.
- Die Karte ist für Zählerstände gedacht. Bei Zählern, die täglich oder monatlich auf 0 springen, `use_sum: true` setzen.

## Entwicklung

Geändert wird nur in `src/`, danach `python3 build.py` ausführen und `dist/` mit einchecken.

Neue Sprache: `src/i18n/en.js` kopieren, z. B. als `it.js`, `I18N.en` in `I18N.it` umbenennen und übersetzen. Datumsformate in `src/common/card.js` ergänzen.

## Lizenz

MIT, siehe [LICENSE](LICENSE).
