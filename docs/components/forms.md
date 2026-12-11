# Formulare

Das Formular-System ist ein zweispaltiges Grid (`.form`), das auf schmalen Bildschirmen automatisch einspaltig wird. Jedes Feld steckt in einem `.input` (Label + Eingabe gestapelt). Eingaben, Textareas und Selects teilen sich denselben Stil.

## Beispiel

<Demo layout="block" padded bg="surface" code='
<form class="form">
  <div class="input">
    <label>Vorname</label>
    <input type="text" placeholder="Max" />
  </div>
  <div class="input">
    <label>Nachname</label>
    <input type="text" placeholder="Mustermann" />
  </div>
  <div class="input">
    <label>Rolle</label>
    <select><option>Mitglied</option><option>Vorstand</option><option>Gast</option></select>
  </div>
  <div class="input">
    <label>Status</label>
    <input type="text" placeholder="aktiv" />
  </div>
</form>
' />

## Volle Breite & Textarea

Ein `.input` kann über beide Spalten gehen (`style="grid-column:1/-1"`). Textareas sind vertikal skalierbar.

<Demo layout="block" padded bg="surface" code='
<form class="form">
  <div class="input" style="grid-column:1/-1">
    <label>Nachricht</label>
    <textarea placeholder="Deine Nachricht an uns …"></textarea>
  </div>
  <div class="input" style="grid-column:1/-1">
    <button class="btn">Absenden</button>
  </div>
</form>
' />

## Mehrere Felder in einer Zeile

`.row` legt Felder innerhalb einer Grid-Zelle nebeneinander.

<Demo layout="block" padded bg="surface" code='
<form class="form">
  <div class="input" style="grid-column:1/-1">
    <label>Zeitraum</label>
    <div class="row">
      <input type="date" />
      <input type="date" />
    </div>
  </div>
</form>
' />

## Klassen

| Klasse | Wirkung |
| --- | --- |
| `.form` | zweispaltiges Grid (1-spaltig unter 820px) |
| `.input` | ein Feld: Label + Eingabe gestapelt |
| `.row` | mehrere Eingaben nebeneinander in einer Zelle |
| `input`, `textarea`, `select` | einheitlicher Feldstil (innerhalb `.input`) |

## Nutzung

```html
<form class="form">
  <div class="input">
    <label>Vorname</label>
    <input type="text" />
  </div>
  <div class="input" style="grid-column:1/-1">
    <label>Nachricht</label>
    <textarea></textarea>
  </div>
</form>
```
