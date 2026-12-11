# Badges

Zwei kleine Status-Elemente: die **Badge** (Pille mit Leuchtpunkt) und die **Date-Badge** (zweizeilige Datumsmarke).

## Badge

`.badge` ist eine Pille; ein optionaler `.dot` setzt einen leuchtenden Statuspunkt davor.

<Demo code='
<span class="badge"><span class="dot"></span> Live</span>
<span class="badge"><span class="dot"></span> 12 Anmeldungen</span>
<span class="badge">Entwurf</span>
' />

## Date-Badge

`.date-badge` zeigt kompakt ein Datum – `<b>` für die Hauptzeile, `<small>` für den Zusatz.

<Demo code='
<span class="date-badge"><b>FR 18.07.</b><small>19:00 Uhr</small></span>
<span class="date-badge"><b>SA 02.08.</b><small>ganztägig</small></span>
' />

## Klassen

| Klasse | Element |
| --- | --- |
| `.badge` | Pille mit Rahmen und dunkler Fläche |
| `.badge .dot` | leuchtender Statuspunkt (Markenrot) |
| `.date-badge` | Datumsmarke (Glas-Optik) |
| `.date-badge b` | Hauptzeile (Datum) |
| `.date-badge small` | Zusatzzeile (Uhrzeit o. Ä.) |

## Nutzung

```html
<span class="badge"><span class="dot"></span> Live</span>

<span class="date-badge">
  <b>FR 18.07.</b>
  <small>19:00 Uhr</small>
</span>
```
