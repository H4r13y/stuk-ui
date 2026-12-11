# Modal & Vollbild-Alert

Modale Dialoge bauen auf dem nativen `<dialog>`-Element auf – kein Framework, keine Abhängigkeit. Öffnen mit `showModal()`, schließen mit `close()`. Der abgedunkelte Backdrop und das Fokus-Trapping kommen vom Browser.

## Bestätigungs-Dialog

Typischer Einsatz: destruktive Aktion absichern. Schweregrad über `.danger` / `.warning` / `.success` / `.info` (färbt das Icon).

<Demo layout="block" padded code='
<button class="btn primary" onclick="document.getElementById(&apos;m&apos;).showModal()">Konto löschen</button>
<dialog class="modal danger" id="m">
  <div class="modal-card">
    <div class="modal-head">
      <span class="modal-icon">⛔</span>
      <span class="modal-title">Wirklich löschen?</span>
    </div>
    <div class="modal-body">Dieser Schritt kann nicht rückgängig gemacht werden. Die Buchungen bleiben erhalten, das Konto wird entfernt.</div>
    <div class="modal-actions">
      <button class="btn ghost" onclick="document.getElementById(&apos;m&apos;).close()">Abbrechen</button>
      <button class="btn primary" onclick="document.getElementById(&apos;m&apos;).close()">Löschen</button>
    </div>
  </div>
</dialog>
' />

## Vollbild-Alert

Mit `.full` füllt der Dialog den ganzen Bildschirm – für Begrüßungen, Blocker oder wichtige Hinweise. (In der Vorschau füllt er den Vorschaurahmen.)

<Demo layout="block" padded code='
<div style="min-height:420px;display:flex;align-items:center;justify-content:center">
  <button class="btn" onclick="document.getElementById(&apos;f&apos;).showModal()">Vollbild-Hinweis zeigen</button>
</div>
<dialog class="modal full info" id="f">
  <div class="modal-card">
    <span class="modal-icon" style="width:58px;height:58px;font-size:26px">🎉</span>
    <h2 style="margin:14px 0 6px">Willkommen bei StuK UI</h2>
    <p class="sub" style="max-width:420px">Eine Design-Sprache für alle StuK-Projekte. Dieser Hinweis nimmt den ganzen Bildschirm ein.</p>
    <div class="modal-actions"><button class="btn" onclick="document.getElementById(&apos;f&apos;).close()">Los geht es</button></div>
  </div>
</dialog>
' />

## Klassen

| Klasse | Wirkung |
| --- | --- |
| `dialog.modal` | zentrierter Dialog mit Backdrop |
| `.modal.full` | **Vollbild** – randlos, mittig ausgerichtet |
| `.modal.info/.success/.warning/.danger` | färbt das `.modal-icon` |
| `.modal-card` | die Dialog-Fläche |
| `.modal-head` · `.modal-icon` · `.modal-title` | Kopfzeile |
| `.modal-body` | Inhalt |
| `.modal-actions` | Button-Zeile (rechtsbündig; bei `.full` zentriert) |

## Nutzung

```html
<button onclick="dlg.showModal()">Löschen</button>

<dialog class="modal danger" id="dlg">
  <div class="modal-card">
    <div class="modal-head">
      <span class="modal-icon">⛔</span>
      <span class="modal-title">Wirklich löschen?</span>
    </div>
    <div class="modal-body">Das kann nicht rückgängig gemacht werden.</div>
    <div class="modal-actions">
      <button class="btn ghost" onclick="dlg.close()">Abbrechen</button>
      <button class="btn primary" onclick="dlg.close()">Löschen</button>
    </div>
  </div>
</dialog>
```

In Blazor/Vue bindest du `showModal()`/`close()` an deine Methoden; die Klassen bleiben gleich.
