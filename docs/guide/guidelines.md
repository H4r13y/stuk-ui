# Design-Richtlinien

Kurze, praktische Regeln, damit StuK-Oberflächen konsistent aussehen – egal in welchem Projekt oder welcher Sprache.

## Grundprinzipien

- **Tokens zuerst.** Nutze Tokens (`var(--surface)`, `var(--border)`, `var(--radius-md)` …) statt fester Farben/Werte. Dann macht jede Komponente Hell/Dunkel automatisch mit.
- **Dunkel ist Standard**, Hell ist vollwertig – entwirf so, dass beides trägt. Teste Kontraste in beiden Modi (oben rechts umschalten).
- **Touch-freundlich.** Primäre Aktionen ≥ 44 px hoch (das ist der `.btn`-Default). Erst in datendichten Tabellen/Admin-Ansichten mit `.sm` verkleinern.
- **Konsistente Radien.** `--radius` (16px) für Karten/Panels, `--radius-md` (12px) für Felder/kleine Flächen, `--radius-pill` für Buttons/Chips. Nicht mischen.
- **Fokus sichtbar lassen.** Alle interaktiven Elemente haben einen Fokus-Ring (`--ring`). Entferne ihn nicht.

## Tabellen

<Demo layout="block" padded code='
<div class="table-wrap">
  <table class="table zebra">
    <thead><tr><th>Beschreibung</th><th>Kategorie</th><th class="num">Betrag</th></tr></thead>
    <tbody>
      <tr><td>Eintritt Sommerfest</td><td>Veranstaltung</td><td class="num">+310,00 €</td></tr>
      <tr><td>Getränkeeinkauf</td><td>Bar</td><td class="num">−142,50 €</td></tr>
    </tbody>
    <tfoot><tr><td colspan="2">Saldo</td><td class="num">+167,50 €</td></tr></tfoot>
  </table>
</div>
' />

- **Tabelle vs. Karten:** vergleichbare Datensätze mit gleichen Feldern → Tabelle. Heterogene, bebilderte Inhalte → [Cards](/components/cards).
- **Zahlen rechtsbündig** mit `.num` (nutzt `tabular-nums`), damit Beträge sauber untereinander stehen. Text bleibt linksbündig.
- **Kopf ruhig halten:** Versalien, klein, kräftig – er strukturiert, drängt sich aber nicht auf (macht `.table` automatisch).
- **Mobil nicht quetschen:** in `.table-wrap` legen → die Tabelle behält ihre Breite und scrollt seitlich.
- **Lange Listen:** `.zebra` für Lesbarkeit, `.sm` für Dichte. **Summen** gehören ins `<tfoot>`.

## Hinweise (Alerts)

- Farbe **immer mit einem Wort** koppeln („Fehler", „Achtung") – nie Bedeutung allein über Farbe transportieren (Barrierefreiheit).
- Sparsam einsetzen. Mehrere Alerts übereinander entwerten sich gegenseitig.
- Schweregrad passend wählen: `info` (Neuigkeit), `success` (Bestätigung), `warning` (fehlende Angabe), `danger` (echter Fehler / destruktiv). Siehe [Alerts](/components/alerts).

## Formulare

- **Label über dem Feld** (das `.input`-Muster), nicht daneben – robuster auf schmalen Bildschirmen.
- Auf Mobilgeräten werden Formulare **einspaltig** (`.form` bricht unter 820 px um). Für volle Breite `style="grid-column:1/-1"`.
- **Ein klarer Primär-Button** pro Formular (`.btn`), sekundäre Aktionen als `.btn.ghost`.

## Buttons

- Genau **eine** primäre Aktion pro Ansicht hervorheben. Alles andere `.ghost` oder `.sm`.
- Destruktives (Löschen) nicht als Markenverlauf tarnen – eigener, klar benannter Button, idealerweise mit Bestätigung.

## Do & Don’t

| ✅ Do | 🚫 Don’t |
| --- | --- |
| Tokens verwenden | Hex-Farben hart ins Markup schreiben |
| Zahlen rechtsbündig (`.num`) | Beträge linksbündig lassen |
| Tabellen mobil in `.table-wrap` | Tabellen auf dem Handy zerquetschen |
| Fokus-Ring sichtbar lassen | `outline: none` ohne Ersatz |
| eine primäre Aktion | drei Buttons gleich laut |

Alle Werte dahinter: [Theming & Tokens](/guide/theming).
