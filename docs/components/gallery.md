# Galerie & Lightbox

Ein responsives Bild-Grid (`.gallery` + `.ph`) und eine Lightbox auf Basis des nativen `<dialog>`. Klick auf ein Foto öffnet es **im Vollbild** – mit Weiter/Zurück durch die Galerie.

> Die Fotos hier sind neutrale Beispiel-Bilder. In deinem Projekt setzt du echte `<img src>` ein.

## Galerie mit Vollbild-Lightbox

<Demo layout="block" padded code='
<div class="gallery">
  <img class="ph" src="/samples/1.svg" alt="Sommerfest 2026" onclick="lb(this)">
  <img class="ph" src="/samples/2.svg" alt="Klubabend" onclick="lb(this)">
  <img class="ph" src="/samples/3.svg" alt="Open Air" onclick="lb(this)">
  <img class="ph" src="/samples/4.svg" alt="Konzert" onclick="lb(this)">
  <img class="ph" src="/samples/5.svg" alt="Jubiläum" onclick="lb(this)">
  <img class="ph" src="/samples/6.svg" alt="Clubfahrt" onclick="lb(this)">
</div>
<dialog class="lightbox" id="lb">
  <div class="frame">
    <img id="lbimg" alt="">
    <div class="cap">
      <span id="lbcap"></span>
      <span style="display:flex;gap:8px">
        <button class="btn sm ghost" onclick="lbnav(-1)">‹</button>
        <button class="btn sm ghost" onclick="lbnav(1)">›</button>
        <button class="btn sm" onclick="document.getElementById(&apos;lb&apos;).close()">Schließen</button>
      </span>
    </div>
  </div>
</dialog>
<script>
var imgs=[].slice.call(document.querySelectorAll(&apos;.gallery .ph&apos;)),cur=0;
function show(){var el=imgs[cur],i=document.getElementById(&apos;lbimg&apos;);i.src=el.src;i.alt=el.alt;document.getElementById(&apos;lbcap&apos;).textContent=el.alt}
function lb(el){cur=imgs.indexOf(el);show();document.getElementById(&apos;lb&apos;).showModal()}
function lbnav(d){cur=(cur+d+imgs.length)%imgs.length;show()}
</script>
' />

## Klassen

| Klasse | Element |
| --- | --- |
| `.gallery` | responsives Grid (4 → 3 → 2 Spalten) |
| `.ph` | Bildkachel (4:3, `object-fit:cover`) – auf `<img>` oder `<div>` |
| `dialog.lightbox` | Lightbox (abgedunkelter Backdrop) |
| `.lightbox .frame` | Rahmen um das Bild |
| `.lightbox img` | das Foto – bis fast Vollbild, ohne Verzerren |
| `.lightbox .cap` | Beschriftung + Navigation |

## Nutzung

```html
<div class="gallery">
  <img class="ph" src="/bilder/1.jpg" alt="Sommerfest" onclick="lb(this)" />
  <img class="ph" src="/bilder/2.jpg" alt="Konzert" onclick="lb(this)" />
</div>

<dialog class="lightbox" id="lb">
  <div class="frame">
    <img id="lbimg" alt="" />
    <div class="cap">
      <span id="lbcap"></span>
      <button class="btn sm" onclick="lb.close()">Schließen</button>
    </div>
  </div>
</dialog>

<script>
  const imgs = [...document.querySelectorAll('.gallery .ph')]
  let cur = 0
  const show = () => {
    const el = imgs[cur]
    lbimg.src = el.src; lbimg.alt = el.alt
    lbcap.textContent = el.alt
  }
  function lb(el) { cur = imgs.indexOf(el); show(); document.getElementById('lb').showModal() }
  function lbnav(d) { cur = (cur + d + imgs.length) % imgs.length; show() }
</script>
```

Die Lightbox ist ein natives `<dialog>` – `showModal()` öffnet, `close()` schließt, der Browser kümmert sich um Backdrop und Fokus.
