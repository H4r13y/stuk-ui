<template>
  <div class="demo">
    <div class="demo-bar">
      <span class="demo-label">Vorschau</span>
      <div class="demo-views" role="group" aria-label="Ansicht">
        <button
          type="button"
          :class="{ on: view === 'desktop' }"
          @click="view = 'desktop'"
          title="Desktop-Ansicht"
        >Desktop</button>
        <button
          type="button"
          :class="{ on: view === 'mobile' }"
          @click="view = 'mobile'"
          title="Mobile-Ansicht (390px)"
        >Mobile</button>
      </div>
    </div>
    <div class="demo-preview" :class="{ mobile: view === 'mobile' }">
      <iframe
        ref="frame"
        :srcdoc="srcdoc"
        :style="{ height: height + 'px' }"
        title="Live-Vorschau"
        sandbox="allow-scripts"
      />
    </div>
    <div class="demo-code">
      <button class="demo-copy" type="button" @click="copy">
        {{ copied ? 'Kopiert ✓' : 'HTML kopieren' }}
      </button>
      <pre><code>{{ code }}</code></pre>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  // Das HTML-Snippet – single source of truth für Vorschau UND Code-Block.
  code: { type: String, required: true },
  // 'row' = Elemente nebeneinander (Buttons, Chips …); 'block' = eigenes Layout.
  layout: { type: String, default: 'row' },
  // Innenabstand der Vorschau
  padded: { type: Boolean, default: true }
})

// Die Vorschau folgt dem Hell/Dunkel-Schalter der Doku.
const { isDark } = useData()

const frame = ref(null)
const height = ref(140)
const copied = ref(false)
const view = ref('desktop')

const rootCss =
  props.layout === 'row'
    ? '.demo-root{display:flex;flex-wrap:wrap;gap:14px;align-items:center}'
    : '.demo-root{display:block}.demo-root>*+*{margin-top:14px}'

// base-aware: funktioniert auch, wenn die Doku unter z.B. /stuk-ui/ liegt
const cssHref = (import.meta.env.BASE_URL || '/') + 'stuk-ui.css'

const srcdoc = computed(() => {
  const theme = isDark.value ? 'dark' : 'light'
  return `<!doctype html><html lang="de" data-theme="${theme}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${cssHref}">
<style>
  :root{--bg-image:none}
  html,body{height:auto;margin:0}
  body{padding:${props.padded ? '28px' : '0'};background:var(--bg);color:var(--text)}
  ${rootCss}
</style></head>
<body><div class="demo-root">${props.code}</div>
<script>
  // In der Vorschau sollen Links/Formulare nicht wegnavigieren
  // (sonst wird der sandboxed iframe weiß). Lightbox-onclick o.ä. bleibt.
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a&&!a.hasAttribute('data-demo-allow'))e.preventDefault()},true)
  document.addEventListener('submit',function(e){e.preventDefault()},true)
  function report(){parent.postMessage({__stukDemo:true,h:Math.ceil(document.documentElement.getBoundingClientRect().height)},'*')}
  if(window.ResizeObserver){new ResizeObserver(report).observe(document.body)}
  window.addEventListener('load',report);report()
<\/script></body></html>`
})

function onMsg(e) {
  if (e && e.data && e.data.__stukDemo) height.value = Math.max(72, e.data.h)
}
onMounted(() => window.addEventListener('message', onMsg))
onBeforeUnmount(() => window.removeEventListener('message', onMsg))

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch {
    /* Clipboard nicht verfügbar – ignorieren */
  }
}
</script>

<style scoped>
.demo {
  margin: 20px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

/* Toolbar */
.demo-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
}
.demo-label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}
.demo-views {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
}
.demo-views button {
  padding: 3px 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  background: transparent;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.15s ease, background 0.15s ease;
}
.demo-views button:hover {
  color: var(--vp-c-text-1);
}
.demo-views button.on {
  color: #fff;
  background: #bc2b25;
}

/* Bühne */
.demo-preview {
  background:
    repeating-conic-gradient(rgba(127, 127, 127, 0.07) 0% 25%, transparent 0% 50%) 50% / 22px 22px;
}
.demo-preview.mobile {
  padding: 18px 0;
}
.demo-preview iframe {
  display: block;
  width: 100%;
  border: 0;
  transition: height 0.15s ease;
}
.demo-preview.mobile iframe {
  width: 390px;
  max-width: 100%;
  margin: 0 auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  box-shadow: 0 10px 34px rgba(0, 0, 0, 0.22);
}

/* Code */
.demo-code {
  position: relative;
  border-top: 1px solid var(--vp-c-divider);
}
.demo-code pre {
  margin: 0;
  padding: 16px 18px;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-alt);
  white-space: pre;
}
.demo-copy {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: #bc2b25;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  opacity: 0.85;
  transition: opacity 0.15s ease;
}
.demo-copy:hover {
  opacity: 1;
}
</style>
