# Alerts

`.alert` ist ein Hinweisblock mit vier Schweregraden. Die Farbe kommt aus den Status-Tokens (`--info`, `--success`, `--warning`, `--error`) und wird per `color-mix` dezent auf die aktuelle Fläche gelegt – funktioniert in Hell wie Dunkel.

## Varianten

<Demo layout="block" padded code='
<div class="alert info"><span>ℹ️</span><div><strong>Info:</strong> Das Klub-Portal hat neue Funktionen bekommen.</div></div>
<div class="alert success"><span>✅</span><div><strong>Erledigt:</strong> Die Abrechnung wurde gespeichert.</div></div>
<div class="alert warning"><span>⚠️</span><div><strong>Achtung:</strong> Zu dieser Buchung fehlt noch ein Beleg.</div></div>
<div class="alert danger"><span>⛔</span><div><strong>Fehler:</strong> Die Buchung konnte nicht verbucht werden.</div></div>
' />

## Klassen

| Klasse | Bedeutung |
| --- | --- |
| `.alert` | Basis (neutral) |
| `.alert.info` | Hinweis / Neuigkeit |
| `.alert.success` | Erfolg / Bestätigung |
| `.alert.warning` | Warnung / fehlende Angabe |
| `.alert.danger` | Fehler / destruktiv |

## Nutzung

```html
<div class="alert warning">
  <span>⚠️</span>
  <div><strong>Achtung:</strong> Zu dieser Buchung fehlt noch ein Beleg.</div>
</div>
```

::: tip
Verlasse dich nie allein auf die Farbe – benenne den Zustand immer auch mit einem Wort („Fehler", „Achtung"). Siehe [Design-Richtlinien](/guide/guidelines).
:::
