<template>
  <div class="demo">
    <div class="demo-preview">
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
.demo-preview {
  background:
    repeating-conic-gradient(rgba(127, 127, 127, 0.07) 0% 25%, transparent 0% 50%) 50% / 22px 22px;
}
.demo-preview iframe {
  display: block;
  width: 100%;
  border: 0;
  transition: height 0.15s ease;
}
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
