# Carousel

Ein horizontaler Slider auf Basis von CSS **Scroll-Snap** – wischen/ziehen funktioniert nativ, Pfeile brauchen nur wenige Zeilen JS. Kein Framework nötig.

## Foto-Carousel

Ein Item pro Ansicht, mit Pfeilen, Swipe und Punkten.

<Demo layout="block" padded code='
<div class="carousel" id="c1">
  <div class="carousel-track">
    <div class="carousel-item"><img src="/samples/1.svg" alt="Sommerfest"></div>
    <div class="carousel-item"><img src="/samples/2.svg" alt="Klubabend"></div>
    <div class="carousel-item"><img src="/samples/3.svg" alt="Open Air"></div>
    <div class="carousel-item"><img src="/samples/4.svg" alt="Konzert"></div>
    <div class="carousel-item"><img src="/samples/5.svg" alt="Jubiläum"></div>
    <div class="carousel-item"><img src="/samples/6.svg" alt="Clubfahrt"></div>
  </div>
  <button class="carousel-btn prev" aria-label="Zurück" onclick="cscroll(&apos;c1&apos;,-1)">‹</button>
  <button class="carousel-btn next" aria-label="Weiter" onclick="cscroll(&apos;c1&apos;,1)">›</button>
</div>
<div class="carousel-dots" id="c1dots">
  <button aria-current="true"></button><button></button><button></button><button></button><button></button><button></button>
</div>
<script>
function cscroll(id,dir){var t=document.getElementById(id).querySelector(&apos;.carousel-track&apos;);t.scrollBy({left:dir*t.clientWidth*0.9,behavior:&apos;smooth&apos;})}
(function(){var t=document.getElementById(&apos;c1&apos;).querySelector(&apos;.carousel-track&apos;);var dots=document.querySelectorAll(&apos;#c1dots button&apos;);dots.forEach(function(d,i){d.onclick=function(){t.scrollTo({left:i*t.clientWidth,behavior:&apos;smooth&apos;})}});t.addEventListener(&apos;scroll&apos;,function(){var i=Math.round(t.scrollLeft/t.clientWidth);dots.forEach(function(d,k){d.setAttribute(&apos;aria-current&apos;,k===i)})})})();
</script>
' />

## Karten-Carousel

Mit `.peek` werden mehrere Items gezeigt und das nächste lugt hervor – ideal für Karten.

<Demo layout="block" padded code='
<div class="carousel peek" id="c2">
  <div class="carousel-track">
    <div class="carousel-item"><div class="card" data-variant="0"><h3>Sommerfest</h3><div class="body"><p class="sub">18.07.2026</p></div></div></div>
    <div class="carousel-item"><div class="card" data-variant="1"><h3>Klubabend</h3><div class="body"><p class="sub">25.07.2026</p></div></div></div>
    <div class="carousel-item"><div class="card" data-variant="2"><h3>Open Air</h3><div class="body"><p class="sub">02.08.2026</p></div></div></div>
    <div class="carousel-item"><div class="card" data-variant="3"><h3>Konzert</h3><div class="body"><p class="sub">09.08.2026</p></div></div></div>
  </div>
  <button class="carousel-btn prev" aria-label="Zurück" onclick="cscroll(&apos;c2&apos;,-1)">‹</button>
  <button class="carousel-btn next" aria-label="Weiter" onclick="cscroll(&apos;c2&apos;,1)">›</button>
</div>
<script>
function cscroll(id,dir){var t=document.getElementById(id).querySelector(&apos;.carousel-track&apos;);t.scrollBy({left:dir*t.clientWidth*0.9,behavior:&apos;smooth&apos;})}
</script>
' />

## Klassen

| Klasse | Wirkung |
| --- | --- |
| `.carousel` | Positionierungs-Kontext für die Pfeile |
| `.carousel-track` | scrollende, snap-ausgerichtete Spur (Swipe nativ) |
| `.carousel-item` | ein Slide (volle Breite) |
| `.carousel.peek` | mehrere Items sichtbar, nächstes lugt hervor |
| `.carousel-btn.prev` / `.next` | runde Navigations-Buttons |
| `.carousel-dots button` | Punkt-Indikatoren (`aria-current="true"` = aktiv) |

## Nutzung

```html
<div class="carousel" id="c">
  <div class="carousel-track">
    <div class="carousel-item"><img src="/foto1.jpg" alt="…"></div>
    <div class="carousel-item"><img src="/foto2.jpg" alt="…"></div>
  </div>
  <button class="carousel-btn prev" onclick="cscroll('c',-1)">‹</button>
  <button class="carousel-btn next" onclick="cscroll('c',1)">›</button>
</div>

<script>
function cscroll(id, dir) {
  const t = document.getElementById(id).querySelector('.carousel-track')
  t.scrollBy({ left: dir * t.clientWidth * 0.9, behavior: 'smooth' })
}
</script>
```

Ohne JS funktioniert der Carousel trotzdem – per Wischen/Trackpad. Die Pfeile sind die progressive Ergänzung.
