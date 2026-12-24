<script setup lang="ts">
defineProps<{
  variant: 'cover' | 'anatomy' | 'stream' | 'sandbox' | 'cpu'
}>()
</script>

<template>
  <!-- S01: Isometric / Layered MDX-to-Native Blueprint -->
  <svg
    v-if="variant === 'cover'"
    viewBox="0 0 420 300"
    class="w-full h-auto max-h-[305px] select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="obsCard" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#090e1a" />
      </linearGradient>
      <linearGradient id="obsCyan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="100%" stop-color="#bae6fd" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="404" height="284" rx="16" fill="url(#obsCard)" stroke="rgba(56,189,248,0.28)" stroke-width="1.2" />
    <g stroke="rgba(148,163,184,0.08)" stroke-width="1">
      <line x1="8" y1="44" x2="412" y2="44" />
      <line x1="210" y1="44" x2="210" y2="292" />
      <line x1="8" y1="168" x2="412" y2="168" />
    </g>
    <circle cx="26" cy="26" r="4" fill="#38bdf8" />
    <text x="38" y="29.5" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">SYSTEM SCHEMATIC · RESPONSE -&gt; INTERFACE</text>

    <rect x="26" y="60" width="166" height="94" rx="10" fill="#050811" stroke="rgba(148,163,184,0.22)" />
    <text x="38" y="79" fill="#38bdf8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">01 · MDX + JSX STREAM</text>
    <text x="38" y="99" fill="#cbd5e1" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">const [d, setD] = 3;</text>
    <text x="38" y="116" fill="#7dd3fc" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">&lt;Slider value={d} /&gt;</text>
    <text x="38" y="133" fill="#94a3b8" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">&lt;Checklist items /&gt;</text>

    <rect x="26" y="182" width="166" height="90" rx="10" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.3)" />
    <text x="38" y="202" fill="#38bdf8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">02 · INCREMENTAL AST/IR</text>
    <text x="38" y="222" fill="#f1f5f9" style="font-size: 11px; font-weight: 600">Whitelist + JS Sandbox</text>
    <text x="38" y="241" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">0ms LLM Round-Trip</text>
    <rect x="38" y="252" width="142" height="6" rx="3" fill="rgba(148,163,184,0.16)" />
    <rect x="38" y="252" width="112" height="6" rx="3" fill="url(#obsCyan)" />

    <path d="M109 154 L109 178" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 3" />
    <path d="M192 226 L224 226" stroke="#38bdf8" stroke-width="1.6" />
    <polygon points="226,226 220,222.5 220,229.5" fill="#38bdf8" />

    <rect x="228" y="60" width="166" height="212" rx="12" fill="#0d1526" stroke="rgba(56,189,248,0.5)" stroke-width="1.3" />
    <text x="242" y="80" fill="#7dd3fc" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">03 · NATIVE INLINE UI</text>
    <text x="242" y="99" fill="#f8fafc" style="font-size: 12px; font-weight: 700">Tokyo vs. SF · 5d</text>
    <rect x="242" y="110" width="138" height="28" rx="6" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.25)" />
    <text x="250" y="128" fill="#e2e8f0" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Avg +3.3°C · °C | °F</text>
    <line x1="244" y1="158" x2="378" y2="158" stroke="rgba(148,163,184,0.28)" stroke-width="4" stroke-linecap="round" />
    <line x1="244" y1="158" x2="326" y2="158" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
    <circle cx="326" cy="158" r="6.5" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" />
    <rect x="242" y="178" width="138" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.2)" />
    <circle cx="253" cy="189" r="4" fill="#38bdf8" />
    <text x="263" y="192.5" fill="#e2e8f0" style="font-size: 9.5px">Umbrella · Wed Rain</text>
    <rect x="242" y="206" width="138" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.2)" />
    <circle cx="253" cy="217" r="4" stroke="#94a3b8" stroke-width="1.3" fill="none" />
    <text x="263" y="220.5" fill="#cbd5e1" style="font-size: 9.5px">Windproof Jacket (SF)</text>
    <text x="242" y="254" fill="#38bdf8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">Web · iOS · Android Native</text>
  </svg>

  <!-- S03: Chat Bubble Anatomy Comparison -->
  <svg
    v-else-if="variant === 'anatomy'"
    viewBox="0 0 460 250"
    class="w-full h-auto max-h-[250px] select-none"
    aria-hidden="true"
  >
    <rect x="6" y="12" width="204" height="226" rx="12" fill="#0b101d" stroke="rgba(148,163,184,0.2)" />
    <text x="20" y="34" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">STATIC TEXT REPLY</text>
    <text x="20" y="54" fill="#cbd5e1" style="font-size: 11.5px; font-weight: 600">纯文本问答（无需塞卡片）</text>
    <rect x="20" y="68" width="166" height="6" rx="3" fill="rgba(148,163,184,0.28)" />
    <rect x="20" y="82" width="142" height="6" rx="3" fill="rgba(148,163,184,0.2)" />
    <rect x="20" y="96" width="154" height="6" rx="3" fill="rgba(148,163,184,0.2)" />
    <rect x="20" y="122" width="174" height="96" rx="8" fill="rgba(255,255,255,0.02)" stroke="rgba(148,163,184,0.14)" />
    <text x="30" y="144" fill="#64748b" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">Model Judgment:</text>
    <text x="30" y="162" fill="#cbd5e1" style="font-size: 10.5px">简单解释继续输出 Markdown</text>
    <text x="30" y="180" fill="#94a3b8" style="font-size: 10px">保持对话高信噪比，拒绝</text>
    <text x="30" y="196" fill="#94a3b8" style="font-size: 10px">每条消息都强行渲染组件</text>

    <path d="M216 125 L242 125" stroke="#38bdf8" stroke-width="1.6" />
    <polygon points="244,125 238,121.5 238,128.5" fill="#38bdf8" />

    <rect x="250" y="12" width="204" height="226" rx="12" fill="#0d1628" stroke="rgba(56,189,248,0.5)" stroke-width="1.3" />
    <text x="264" y="34" fill="#38bdf8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">CONTENT + INTERFACE</text>
    <text x="264" y="54" fill="#f8fafc" style="font-size: 11.5px; font-weight: 700">内联原生微应用（按需合成）</text>
    <rect x="264" y="68" width="150" height="6" rx="3" fill="rgba(148,163,184,0.35)" />
    <rect x="264" y="88" width="176" height="132" rx="9" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.35)" />
    <text x="276" y="108" fill="#bae6fd" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">&lt;Card&gt; + &lt;Slider&gt;</text>
    <rect x="276" y="118" width="70" height="24" rx="5" fill="#08101f" stroke="rgba(56,189,248,0.3)" />
    <text x="285" y="134" fill="#f8fafc" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Tokyo 18°</text>
    <rect x="354" y="118" width="74" height="24" rx="5" fill="#08101f" stroke="rgba(148,163,184,0.25)" />
    <text x="364" y="134" fill="#cbd5e1" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">SF 15°</text>
    <line x1="278" y1="160" x2="424" y2="160" stroke="rgba(56,189,248,0.35)" stroke-width="3.5" stroke-linecap="round" />
    <circle cx="362" cy="160" r="5.5" fill="#38bdf8" />
    <rect x="276" y="178" width="152" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="rgba(56,189,248,0.45)" />
    <text x="286" y="196" fill="#e0f2fe" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Instant Sandbox State</text>
  </svg>

  <!-- S06: Streaming Timeline Race (Raw HTML Blocking vs Incremental Patching) -->
  <svg
    v-else-if="variant === 'stream'"
    viewBox="0 0 820 145"
    class="w-full h-auto max-h-[145px] select-none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="816" height="141" rx="12" fill="#0a101d" stroke="rgba(148,163,184,0.18)" />
    <text x="22" y="25" fill="#94a3b8" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">TIME TO INTERACTIVE (TTI) TIMELINE · STREAMING TOKENS -&gt; FIRST USABLE WIDGET</text>

    <text x="22" y="58" fill="#fda4af" style="font-size: 11px; font-weight: 600; font-family: 'JetBrains Mono', monospace">Raw HTML</text>
    <rect x="135" y="43" width="490" height="22" rx="5" fill="rgba(244,63,94,0.12)" stroke="rgba(244,63,94,0.35)" stroke-dasharray="4 3" />
    <text x="150" y="58" fill="#fecdd3" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Waiting for &lt;/style&gt; + full DOM + &lt;/script&gt; closure (Unusable)</text>
    <rect x="633" y="43" width="162" height="22" rx="5" fill="rgba(244,63,94,0.28)" stroke="#fb7185" />
    <text x="648" y="58" fill="#fff1f2" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Late Mount &amp; Hydrate</text>

    <text x="22" y="104" fill="#7dd3fc" style="font-size: 11px; font-weight: 600; font-family: 'JetBrains Mono', monospace">Intelligent UI</text>
    <rect x="135" y="89" width="155" height="24" rx="5" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" />
    <text x="147" y="105" fill="#e0f2fe" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">AST Chunk 1 · Ready</text>
    <rect x="298" y="89" width="165" height="24" rx="5" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" />
    <text x="310" y="105" fill="#e0f2fe" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Slider Interactive ✓</text>
    <rect x="471" y="89" width="165" height="24" rx="5" fill="rgba(16,185,129,0.2)" stroke="#34d399" />
    <text x="483" y="105" fill="#d1fae5" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Checklist Patched ✓</text>
    <rect x="644" y="89" width="151" height="24" rx="5" fill="rgba(16,185,129,0.26)" stroke="#34d399" />
    <text x="656" y="105" fill="#ecfdf5" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Stream Complete</text>
  </svg>

  <!-- S07: Sandbox Defense-in-Depth & Native Bridge -->
  <svg
    v-else-if="variant === 'sandbox'"
    viewBox="0 0 430 250"
    class="w-full h-auto max-h-[250px] select-none"
    aria-hidden="true"
  >
    <rect x="6" y="8" width="418" height="234" rx="14" fill="#090f1c" stroke="rgba(148,163,184,0.22)" />
    <text x="22" y="29" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">HOST CONVERSATION BOUNDARY · ZERO NETWORK / DOM LEAK</text>

    <rect x="24" y="42" width="234" height="182" rx="11" fill="rgba(56,189,248,0.05)" stroke="rgba(56,189,248,0.45)" stroke-dasharray="5 3" />
    <text x="36" y="61" fill="#38bdf8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">ISOLATED CLIENT SANDBOX</text>

    <rect x="38" y="73" width="206" height="66" rx="8" fill="#050811" stroke="rgba(148,163,184,0.24)" />
    <text x="50" y="93" fill="#f8fafc" style="font-size: 11px; font-weight: 700">Local State Engine</text>
    <text x="50" y="111" fill="#7dd3fc" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">useState · event callbacks</text>
    <text x="50" y="126" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">No fetch() · No cookie/token</text>

    <rect x="38" y="150" width="206" height="58" rx="8" fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.35)" />
    <text x="50" y="170" fill="#fda4af" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">AUTOMATED RED-TEAMING</text>
    <text x="50" y="188" fill="#cbd5e1" style="font-size: 9.5px">拦截 Prompt Injection 与外泄</text>

    <path d="M258 112 L288 112" stroke="#38bdf8" stroke-width="1.8" />
    <polygon points="290,112 284,108.5 284,115.5" fill="#38bdf8" />
    <text x="273" y="104" text-anchor="middle" fill="#7dd3fc" style="font-size: 7.5px; font-family: 'JetBrains Mono', monospace">JSON</text>

    <rect x="294" y="42" width="114" height="182" rx="11" fill="#0d1628" stroke="rgba(52,211,153,0.4)" />
    <text x="306" y="61" fill="#6ee7b7" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">NATIVE UI</text>
    <rect x="306" y="75" width="90" height="36" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
    <text x="318" y="97" fill="#f8fafc" style="font-size: 10.5px; font-weight: 600">Web React</text>
    <rect x="306" y="121" width="90" height="36" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
    <text x="318" y="143" fill="#f8fafc" style="font-size: 10.5px; font-weight: 600">iOS SwiftUI</text>
    <rect x="306" y="167" width="90" height="36" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
    <text x="318" y="189" fill="#f8fafc" style="font-size: 10.5px; font-weight: 600">Android</text>
  </svg>

  <!-- S08: Server CPU Cliff & Codex Optimization Drop -->
  <svg
    v-else
    viewBox="0 0 460 220"
    class="w-full h-auto max-h-[220px] select-none"
    aria-hidden="true"
  >
    <rect x="4" y="6" width="452" height="208" rx="14" fill="#0a101d" stroke="rgba(148,163,184,0.2)" />
    <text x="24" y="29" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">SERVER CPU OVERHEAD TELEMETRY · BEFORE VS. AFTER CODEX PROFILING</text>
    <line x1="36" y1="176" x2="424" y2="176" stroke="rgba(148,163,184,0.28)" stroke-width="1.2" />

    <rect x="64" y="54" width="110" height="122" rx="8" fill="rgba(244,63,94,0.2)" stroke="#fb7185" stroke-width="1.4" />
    <text x="119" y="86" text-anchor="middle" fill="#fda4af" style="font-size: 21px; font-weight: 800; font-family: 'JetBrains Mono', monospace">&gt;+100%</text>
    <text x="119" y="106" text-anchor="middle" fill="#fecdd3" style="font-size: 10px">早期压测开销翻倍</text>
    <text x="119" y="196" text-anchor="middle" fill="#94a3b8" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Early Load Test</text>

    <path d="M186 92 C230 92, 236 146, 278 152" fill="none" stroke="#38bdf8" stroke-width="2.2" />
    <polygon points="282,152 275,148 275.5,155.5" fill="#38bdf8" />
    <rect x="192" y="64" width="96" height="22" rx="11" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.45)" />
    <text x="240" y="78" text-anchor="middle" fill="#bae6fd" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">Codex 剖析热路径</text>

    <rect x="292" y="156" width="110" height="20" rx="5" fill="rgba(16,185,129,0.28)" stroke="#34d399" stroke-width="1.4" />
    <text x="347" y="144" text-anchor="middle" fill="#6ee7b7" style="font-size: 19px; font-weight: 800; font-family: 'JetBrains Mono', monospace">低个位数%</text>
    <text x="347" y="196" text-anchor="middle" fill="#94a3b8" style="font-size: 10px; font-family: 'JetBrains Mono', monospace">Production Launch</text>
  </svg>
</template>
