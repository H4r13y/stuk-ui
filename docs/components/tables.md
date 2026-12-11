# Tabellen

`.table` gibt jeder `<table>` den StuK-Look: dezente Trennlinien, ein ruhiger Kopf in Versalien, Zeilen-Hover. Für Mobilgeräte legst du die Tabelle in einen `.table-wrap` – dann scrollt sie seitlich statt zu zerquetschen.

> Schalte in der Vorschau unten rechts auf **Mobile**, um das seitliche Scrollen zu sehen.

## Standard

<Demo layout="block" padded code='
<div class="table-wrap">
  <table class="table">
    <thead>
      <tr><th>Datum</th><th>Beschreibung</th><th>Kategorie</th><th class="num">Betrag</th></tr>
    </thead>
    <tbody>
      <tr><td>18.07.2026</td><td>Getränkeeinkauf</td><td>Bar</td><td class="num">−142,50 €</td></tr>
      <tr><td>20.07.2026</td><td>Eintritt Sommerfest</td><td>Veranstaltung</td><td class="num">+310,00 €</td></tr>
      <tr><td>22.07.2026</td><td>Reinigung</td><td>Betrieb</td><td class="num">−48,00 €</td></tr>
    </tbody>
  </table>
</div>
' />

## Zebra + kompakt

`.zebra` streift jede zweite Zeile, `.sm` macht die Tabelle datendicht – gut für lange Admin-Listen.

<Demo layout="block" padded code='
<table class="table zebra sm">
  <thead>
    <tr><th>Mitglied</th><th>Rolle</th><th class="num">Beiträge</th><th>Status</th></tr>
  </thead>
  <tbody>
    <tr><td>Anna Berg</td><td>Vorstand</td><td class="num">12</td><td>aktiv</td></tr>
    <tr><td>Ben Cordes</td><td>Mitglied</td><td class="num">9</td><td>aktiv</td></tr>
    <tr><td>Cara Dietz</td><td>Mitglied</td><td class="num">11</td><td>aktiv</td></tr>
    <tr><td>Deniz Erk</td><td>Gast</td><td class="num">3</td><td>offen</td></tr>
  </tbody>
</table>
' />

## Mit Summenzeile

Zahlen gehören rechtsbündig (Klasse `.num`, nutzt `tabular-nums`); Summen in ein `<tfoot>`.

<Demo layout="block" padded code='
<div class="table-wrap">
  <table class="table">
    <thead>
      <tr><th>Position</th><th>Kategorie</th><th class="num">Betrag</th></tr>
    </thead>
    <tbody>
      <tr><td>Eintritt Sommerfest</td><td>Veranstaltung</td><td class="num">+310,00 €</td></tr>
      <tr><td>Getränkeeinkauf</td><td>Bar</td><td class="num">−142,50 €</td></tr>
      <tr><td>Reinigung</td><td>Betrieb</td><td class="num">−48,00 €</td></tr>
    </tbody>
    <tfoot>
      <tr><td colspan="2">Saldo</td><td class="num">+119,50 €</td></tr>
    </tfoot>
  </table>
</div>
' />

## Klassen

| Klasse | Wirkung |
| --- | --- |
| `.table` | Basis-Styling für `<table>` |
| `.table.zebra` | abwechselnd gestreifte Zeilen |
| `.table.sm` | kompakte, datendichte Variante |
| `.num` (auf `th`/`td`) | rechtsbündige Zahlen mit `tabular-nums` |
| `.table-wrap` (umschließend) | gerahmt, abgerundet, seitlich scrollbar (Mobile) |
| `<tfoot>` | Summen-/Saldozeile mit Oberlinie |

## Nutzung

```html
<div class="table-wrap">
  <table class="table zebra">
    <thead>
      <tr><th>Datum</th><th>Beschreibung</th><th class="num">Betrag</th></tr>
    </thead>
    <tbody>
      <tr><td>18.07.2026</td><td>Getränkeeinkauf</td><td class="num">−142,50 €</td></tr>
    </tbody>
  </table>
</div>
```

Mehr zu Einsatz und Ausrichtung: [Design-Richtlinien](/guide/guidelines).
