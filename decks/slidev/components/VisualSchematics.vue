<script setup lang="ts">
defineProps<{
  variant: 'cover' | 'evolution' | 'compiler-cpu' | 'sandbox' | 'native'
}>()
</script>

<template>
  <!-- S01: Layered MDX-to-Native Blueprint -->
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
    <text x="38" y="29.5" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">SYSTEM BLUEPRINT · RESPONSE -&gt; INTERFACE</text>

    <rect x="26" y="60" width="166" height="94" rx="10" fill="#050811" stroke="rgba(148,163,184,0.22)" />
    <text x="38" y="79" fill="#38bdf8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">01 · MDX + JSX STREAM</text>
    <text x="38" y="99" fill="#cbd5e1" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">const [d, setD] = 5;</text>
    <text x="38" y="116" fill="#7dd3fc" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">&lt;Slider value={d} /&gt;</text>
    <text x="38" y="133" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">&lt;Checklist items /&gt;</text>

    <rect x="26" y="182" width="166" height="90" rx="10" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.3)" />
    <text x="38" y="202" fill="#38bdf8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">02 · COMPILER + SANDBOX</text>
    <text x="38" y="222" fill="#f1f5f9" style="font-size: 10.5px; font-weight: 600">UI Tree JSON + Safe JS</text>
    <text x="38" y="241" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">0 LLM Round-Trip</text>
    <rect x="38" y="252" width="142" height="6" rx="3" fill="rgba(148,163,184,0.16)" />
    <rect x="38" y="252" width="112" height="6" rx="3" fill="url(#obsCyan)" />

    <path d="M109 154 L109 178" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 3" />
    <path d="M192 226 L224 226" stroke="#38bdf8" stroke-width="1.6" />
    <polygon points="226,226 220,222.5 220,229.5" fill="#38bdf8" />

    <rect x="228" y="60" width="166" height="212" rx="12" fill="#0d1526" stroke="rgba(56,189,248,0.5)" stroke-width="1.3" />
    <text x="242" y="80" fill="#7dd3fc" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">03 · NATIVE INLINE UI</text>
    <text x="242" y="99" fill="#f8fafc" style="font-size: 11.5px; font-weight: 700">Tokyo vs. SF · 5d</text>
    <rect x="242" y="110" width="138" height="28" rx="6" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.25)" />
    <text x="250" y="128" fill="#e2e8f0" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">Avg +3.4°C · °C | °F</text>
    <line x1="244" y1="158" x2="378" y2="158" stroke="rgba(148,163,184,0.28)" stroke-width="4" stroke-linecap="round" />
    <line x1="244" y1="158" x2="342" y2="158" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
    <circle cx="342" cy="158" r="6.5" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" />
    <rect x="242" y="178" width="138" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.2)" />
    <circle cx="253" cy="189" r="4" fill="#38bdf8" />
    <text x="263" y="192.5" fill="#e2e8f0" style="font-size: 9px">Umbrella · Wed Rain</text>
    <rect x="242" y="206" width="138" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.2)" />
    <circle cx="253" cy="217" r="4" stroke="#94a3b8" stroke-width="1.3" fill="none" />
    <text x="263" y="220.5" fill="#cbd5e1" style="font-size: 9px">Windproof Jacket (SF)</text>
    <text x="242" y="254" fill="#38bdf8" style="font-size: 8.8px; font-family: 'JetBrains Mono', monospace">React · SwiftUI · Compose</text>
  </svg>

  <!-- S03: Three Historical Generations & Limits -->
  <svg
    v-else-if="variant === 'evolution'"
    viewBox="0 0 880 218"
    class="w-full h-auto max-h-[218px] select-none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="876" height="214" rx="12" fill="#070c17" stroke="rgba(148,163,184,0.18)" />
    <text x="24" y="25" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">以前让 AI 画界面 · 三条老路各有硬伤</text>

    <!-- Gen 1: Markdown -->
    <rect x="22" y="42" width="256" height="156" rx="10" fill="#0c1220" stroke="rgba(148,163,184,0.28)" />
    <text x="38" y="64" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">GEN 01 · STATIC TEXT</text>
    <text x="38" y="86" fill="#f8fafc" style="font-size: 14px; font-weight: 700">Markdown</text>
    <line x1="38" y1="98" x2="262" y2="98" stroke="rgba(148,163,184,0.16)" />
    <text x="38" y="118" fill="#6ee7b7" style="font-size: 10px">+ 流式极快、Token 最省 (485 tok)</text>
    <text x="38" y="138" fill="#fda4af" style="font-size: 10px">- 永远静态，无法切单位/调天数</text>
    <text x="38" y="156" fill="#fda4af" style="font-size: 10px">- 每次修改都需反复追问 LLM</text>
    <rect x="38" y="170" width="96" height="16" rx="4" fill="rgba(244,63,94,0.14)" stroke="rgba(244,63,94,0.35)" />
    <text x="86" y="181" text-anchor="middle" fill="#fecdd3" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">NO INTERACTIVITY</text>

    <!-- Arrow 1->2 -->
    <path d="M282 120 L306 120" stroke="#64748b" stroke-width="1.8" />
    <polygon points="310,120 303,116 303,124" fill="#64748b" />

    <!-- Gen 2: Prebuilt Cards -->
    <rect x="312" y="42" width="256" height="156" rx="10" fill="#0c1220" stroke="rgba(251,191,36,0.3)" />
    <text x="328" y="64" fill="#fde68a" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">GEN 02 · FIXED SCHEMA</text>
    <text x="328" y="86" fill="#f8fafc" style="font-size: 14px; font-weight: 700">Prebuilt Cards</text>
    <line x1="328" y1="98" x2="552" y2="98" stroke="rgba(148,163,184,0.16)" />
    <text x="328" y="118" fill="#6ee7b7" style="font-size: 10px">+ 原生质感好、安全边界清晰</text>
    <text x="328" y="138" fill="#fda4af" style="font-size: 10px">- Schema 写死，组合查询爆炸</text>
    <text x="328" y="156" fill="#fda4af" style="font-size: 10px">- 双城对比只能硬塞两张单城卡</text>
    <rect x="328" y="170" width="114" height="16" rx="4" fill="rgba(251,191,36,0.14)" stroke="rgba(251,191,36,0.35)" />
    <text x="385" y="181" text-anchor="middle" fill="#fde68a" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">SCHEMA EXPLOSION</text>

    <!-- Arrow 2->3 -->
    <path d="M572 120 L596 120" stroke="#64748b" stroke-width="1.8" />
    <polygon points="600,120 593,116 593,124" fill="#64748b" />

    <!-- Gen 3: Raw HTML -->
    <rect x="602" y="42" width="256" height="156" rx="10" fill="#0c1220" stroke="rgba(244,63,94,0.36)" />
    <text x="618" y="64" fill="#fda4af" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">GEN 03 · FREEFORM CODE</text>
    <text x="618" y="86" fill="#f8fafc" style="font-size: 14px; font-weight: 700">Raw HTML + CSS + JS</text>
    <line x1="618" y1="98" x2="842" y2="98" stroke="rgba(148,163,184,0.16)" />
    <text x="618" y="118" fill="#6ee7b7" style="font-size: 10px">+ 理论表达力无限、可写任意 JS</text>
    <text x="618" y="138" fill="#fda4af" style="font-size: 10px">- Token 暴涨 (2,447 tok) 难流式</text>
    <text x="618" y="156" fill="#fda4af" style="font-size: 10px">- 移动端 WebView 割裂与安全风险</text>
    <rect x="618" y="170" width="122" height="16" rx="4" fill="rgba(244,63,94,0.16)" stroke="rgba(244,63,94,0.4)" />
    <text x="679" y="181" text-anchor="middle" fill="#fecdd3" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">BLOAT &amp; WEBVIEW</text>
  </svg>

  <!-- S08: Server Compiler CPU Overhead Drop -->
  <svg
    v-else-if="variant === 'compiler-cpu'"
    viewBox="0 0 430 250"
    class="w-full h-auto max-h-[250px] select-none"
    aria-hidden="true"
  >
    <rect x="4" y="6" width="422" height="238" rx="12" fill="#090f1c" stroke="rgba(148,163,184,0.2)" />
    <text x="20" y="27" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">SERVER CPU OVERHEAD · BEFORE VS. AFTER CODEX AGENTS</text>
    <line x1="34" y1="196" x2="396" y2="196" stroke="rgba(148,163,184,0.28)" stroke-width="1.2" />

    <!-- Dashed baseline -->
    <line x1="34" y1="176" x2="396" y2="176" stroke="rgba(52,211,153,0.28)" stroke-width="1" stroke-dasharray="3 3" />

    <!-- Before bar -->
    <rect x="54" y="62" width="110" height="134" rx="8" fill="rgba(244,63,94,0.2)" stroke="#fb7185" stroke-width="1.4" />
    <text x="109" y="96" text-anchor="middle" fill="#fda4af" style="font-size: 19px; font-weight: 800; font-family: 'JetBrains Mono', monospace">&gt;+100%</text>
    <text x="109" y="116" text-anchor="middle" fill="#fecdd3" style="font-size: 9.5px">压测 CPU 翻倍</text>
    <text x="109" y="132" fill="#fda4af" text-anchor="middle" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Repeated Parse</text>
    <text x="109" y="216" text-anchor="middle" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">Early Load Test</text>

    <!-- Arrow -->
    <path d="M174 102 C214 102, 224 154, 260 162" fill="none" stroke="#38bdf8" stroke-width="2.2" />
    <polygon points="264,163 256,158 257,166" fill="#38bdf8" />
    <rect x="172" y="64" width="102" height="24" rx="12" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.45)" />
    <text x="223" y="79.5" text-anchor="middle" fill="#bae6fd" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">并发 Codex 剖析</text>

    <!-- After bar -->
    <rect x="272" y="176" width="110" height="20" rx="5" fill="rgba(16,185,129,0.28)" stroke="#34d399" stroke-width="1.4" />
    <text x="327" y="189" text-anchor="middle" fill="#d1fae5" style="font-size: 8px; font-family: 'JetBrains Mono', monospace">target &lt;5%</text>
    <text x="327" y="148" text-anchor="middle" fill="#6ee7b7" style="font-size: 16.5px; font-weight: 800; font-family: 'JetBrains Mono', monospace">低个位数%</text>
    <text x="327" y="165" text-anchor="middle" fill="#a7f3d0" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Cache + Inc. Diff</text>
    <text x="327" y="216" text-anchor="middle" fill="#94a3b8" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">Production GA</text>
  </svg>

  <!-- S09: Client Sandbox Isolation & Automated Red-Teaming -->
  <svg
    v-else-if="variant === 'sandbox'"
    viewBox="0 0 430 265"
    class="w-full h-auto max-h-[265px] select-none"
    aria-hidden="true"
  >
    <rect x="4" y="6" width="422" height="253" rx="12" fill="#090f1c" stroke="rgba(148,163,184,0.22)" />
    <text x="20" y="27" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">ISOLATED SANDBOX BOUNDARY · MINIMAL PRIVILEGE</text>

    <!-- Blocked capabilities -->
    <rect x="18" y="40" width="394" height="32" rx="7" fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.32)" />
    <text x="30" y="60" fill="#fda4af" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">BLOCKED: host DOM · cookies · localStorage · fetch() · user PII</text>

    <!-- Sandbox box -->
    <rect x="18" y="84" width="238" height="160" rx="10" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.5)" stroke-dasharray="5 3" />
    <text x="32" y="103" fill="#38bdf8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">SANDBOX RUNTIME</text>

    <rect x="32" y="114" width="210" height="54" rx="7" fill="#050811" stroke="rgba(148,163,184,0.26)" />
    <text x="44" y="135" fill="#f8fafc" style="font-size: 11px; font-weight: 700">Custom Reconciler</text>
    <text x="44" y="153" fill="#7dd3fc" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">useState · event callbacks</text>

    <rect x="32" y="178" width="210" height="52" rx="7" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.36)" />
    <text x="44" y="198" fill="#fda4af" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">AUTOMATED RED-TEAMING</text>
    <text x="44" y="216" fill="#fecdd3" style="font-size: 9px">Prompt Injection · Escape · Exfil</text>

    <!-- Controlled bridge -->
    <path d="M258 140 L294 140" stroke="#34d399" stroke-width="1.8" />
    <polygon points="298,140 291,136 291,144" fill="#34d399" />
    <path d="M298 188 L262 188" stroke="#38bdf8" stroke-width="1.8" />
    <polygon points="258,188 265,184 265,192" fill="#38bdf8" />
    <text x="278" y="132" text-anchor="middle" fill="#6ee7b7" style="font-size: 8px; font-family: 'JetBrains Mono', monospace">patches</text>
    <text x="278" y="203" text-anchor="middle" fill="#7dd3fc" style="font-size: 8px; font-family: 'JetBrains Mono', monospace">events</text>

    <!-- Native host -->
    <rect x="300" y="84" width="112" height="160" rx="10" fill="#0d1628" stroke="rgba(52,211,153,0.45)" />
    <text x="356" y="106" text-anchor="middle" fill="#6ee7b7" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">HOST SHELL</text>
    <rect x="312" y="120" width="88" height="46" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
    <text x="356" y="140" text-anchor="middle" fill="#f8fafc" style="font-size: 10px; font-weight: 600">Apply Patch</text>
    <text x="356" y="155" text-anchor="middle" fill="#94a3b8" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Dirty nodes</text>
    <rect x="312" y="178" width="88" height="46" rx="6" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)" />
    <text x="356" y="198" text-anchor="middle" fill="#e0f2fe" style="font-size: 10px; font-weight: 600">User Input</text>
    <text x="356" y="213" text-anchor="middle" fill="#7dd3fc" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">0 LLM RTT</text>
  </svg>

  <!-- S10: Platform-Native Renderers vs Mobile WebView -->
  <svg
    v-else
    viewBox="0 0 430 258"
    class="w-full h-auto max-h-[258px] select-none"
    aria-hidden="true"
  >
    <rect x="4" y="6" width="422" height="246" rx="12" fill="#090f1c" stroke="rgba(148,163,184,0.22)" />
    <text x="20" y="27" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">UNIFIED UI TREE JSON -&gt; NATIVE RENDERERS (NO WEBVIEW)</text>

    <!-- Source Tree -->
    <rect x="20" y="88" width="112" height="84" rx="9" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.4" />
    <text x="76" y="114" text-anchor="middle" fill="#38bdf8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">UI TREE JSON</text>
    <text x="76" y="133" text-anchor="middle" fill="#f8fafc" style="font-size: 10.5px; font-weight: 700">Unified IR</text>
    <text x="76" y="151" text-anchor="middle" fill="#cbd5e1" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">OTA Rule Map</text>

    <!-- Fan out arrows -->
    <path d="M132 110 L170 68" stroke="#38bdf8" stroke-width="1.6" />
    <path d="M132 130 L170 130" stroke="#34d399" stroke-width="1.6" />
    <path d="M132 150 L170 192" stroke="#34d399" stroke-width="1.6" />

    <!-- Web React -->
    <rect x="172" y="44" width="132" height="46" rx="8" fill="#0d1628" stroke="rgba(56,189,248,0.45)" />
    <text x="184" y="64" fill="#f8fafc" style="font-size: 11px; font-weight: 700">React (Web)</text>
    <text x="184" y="79" fill="#7dd3fc" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Design System + A11y</text>

    <!-- iOS SwiftUI -->
    <rect x="172" y="106" width="132" height="46" rx="8" fill="#0d1628" stroke="rgba(52,211,153,0.45)" />
    <text x="184" y="126" fill="#f8fafc" style="font-size: 11px; font-weight: 700">SwiftUI (iOS)</text>
    <text x="184" y="141" fill="#6ee7b7" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Native scroll &amp; font</text>

    <!-- Android Compose -->
    <rect x="172" y="168" width="132" height="46" rx="8" fill="#0d1628" stroke="rgba(52,211,153,0.45)" />
    <text x="184" y="188" fill="#f8fafc" style="font-size: 10.5px; font-weight: 700">Compose (Android)</text>
    <text x="184" y="203" fill="#6ee7b7" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Native touch &amp; dark</text>

    <!-- Crossed-out WebView box -->
    <rect x="318" y="44" width="94" height="170" rx="8" fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.38)" stroke-dasharray="4 3" />
    <text x="365" y="68" text-anchor="middle" fill="#fda4af" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">AVOIDED</text>
    <text x="365" y="92" text-anchor="middle" fill="#fecdd3" style="font-size: 11px; font-weight: 700">WebView</text>
    <text x="365" y="118" text-anchor="middle" fill="#fda4af" style="font-size: 8.8px">冷启动慢</text>
    <text x="365" y="138" text-anchor="middle" fill="#fda4af" style="font-size: 8.8px">滚动割裂</text>
    <text x="365" y="158" text-anchor="middle" fill="#fda4af" style="font-size: 8.8px">内存膨胀</text>
    <text x="365" y="178" text-anchor="middle" fill="#fda4af" style="font-size: 8.8px">偶发崩溃</text>
    <line x1="330" y1="196" x2="400" y2="196" stroke="#fb7185" stroke-width="1.5" />

    <!-- Bottom OTA note -->
    <rect x="20" y="224" width="392" height="20" rx="5" fill="rgba(56,189,248,0.09)" />
    <text x="216" y="237.5" text-anchor="middle" fill="#bae6fd" style="font-size: 8.8px; font-family: 'JetBrains Mono', monospace">OTA Hot Update · 新增或调整原语映射免 iOS / Android 全量发版</text>
  </svg>
</template>
