<script lang="ts">
  let {
    variant,
    label = '',
  }: {
    variant: 'cover' | 'anatomy' | 'stream' | 'sandbox' | 'cpu' | 'ok' | 'no'
    label?: string
  } = $props()
</script>

{#if variant === 'ok'}
  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/14 text-emerald-300 border border-emerald-400/35 whitespace-nowrap">
    <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
      <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
    {label}
  </span>
{:else if variant === 'no'}
  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-rose-500/12 text-rose-300 border border-rose-400/30 whitespace-nowrap">
    <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
      <path d="M5 5L9 9M9 5L5 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
    </svg>
    {label}
  </span>
{:else if variant === 'cover'}
  <svg viewBox="0 0 430 310" class="w-full h-auto max-h-[315px] select-none" aria-hidden="true">
    <rect x="6" y="6" width="418" height="298" rx="18" fill="#0d1022" stroke="rgba(129,140,248,0.38)" stroke-width="1.3" />
    <circle cx="26" cy="26" r="4" fill="#818cf8" />
    <text x="38" y="30" fill="#a5b4fc" font-size="10" font-family="JetBrains Mono, monospace">KINETIC STAGE · STREAMING MDX -&gt; NATIVE UI</text>
    <line x1="6" y1="44" x2="424" y2="44" stroke="rgba(165,180,252,0.12)" />

    <rect x="24" y="60" width="174" height="102" rx="12" fill="#060813" stroke="rgba(165,180,252,0.22)" />
    <text x="36" y="80" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">01 · MODEL OUTPUT</text>
    <text x="36" y="102" fill="#e2e8f0" font-size="10.5" font-family="JetBrains Mono, monospace">const [days, set] = 5;</text>
    <text x="36" y="120" fill="#c7d2fe" font-size="10.5" font-family="JetBrains Mono, monospace">&lt;Slider value=&#123;days&#125;/&gt;</text>
    <text x="36" y="138" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">&lt;Checklist items /&gt;</text>

    <rect x="24" y="184" width="174" height="98" rx="12" fill="rgba(129,140,248,0.1)" stroke="rgba(129,140,248,0.4)" />
    <text x="36" y="205" fill="#c7d2fe" font-size="9.5" font-family="JetBrains Mono, monospace">02 · COMPILER + SANDBOX</text>
    <text x="36" y="227" fill="#ffffff" font-size="11.5" font-weight="700">Incremental AST Patch</text>
    <text x="36" y="246" fill="#cbd5e1" font-size="10" font-family="JetBrains Mono, monospace">0ms Local State Update</text>
    <rect x="36" y="259" width="146" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
    <rect x="36" y="259" width="116" height="6" rx="3" fill="#818cf8" />

    <path d="M111 162 L111 182" stroke="#818cf8" stroke-width="1.6" stroke-dasharray="3 3" />
    <path d="M198 232 L228 232" stroke="#818cf8" stroke-width="1.8" />
    <polygon points="231,232 224,228 224,236" fill="#818cf8" />

    <rect x="234" y="60" width="172" height="222" rx="14" fill="#12162e" stroke="#818cf8" stroke-width="1.4" />
    <text x="248" y="81" fill="#c7d2fe" font-size="9.5" font-family="JetBrains Mono, monospace">03 · NATIVE WIDGET</text>
    <text x="248" y="103" fill="#ffffff" font-size="13" font-weight="700">Tokyo vs. SF</text>
    <rect x="248" y="114" width="144" height="30" rx="7" fill="rgba(129,140,248,0.16)" stroke="rgba(129,140,248,0.38)" />
    <text x="258" y="133" fill="#e0e7ff" font-size="10.5" font-family="JetBrains Mono, monospace">Avg +3.3°C · °C / °F</text>
    <line x1="250" y1="166" x2="388" y2="166" stroke="rgba(255,255,255,0.18)" stroke-width="4" stroke-linecap="round" />
    <line x1="250" y1="166" x2="342" y2="166" stroke="#818cf8" stroke-width="4" stroke-linecap="round" />
    <circle cx="342" cy="166" r="6.5" fill="#ffffff" stroke="#818cf8" stroke-width="2" />
    <rect x="248" y="188" width="144" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
    <text x="260" y="204" fill="#e2e8f0" font-size="10">✓ Foldable Umbrella</text>
    <rect x="248" y="218" width="144" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
    <text x="260" y="234" fill="#cbd5e1" font-size="10">○ Windproof Jacket</text>
    <text x="248" y="266" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">Web · iOS · Android</text>
  </svg>
{:else if variant === 'anatomy'}
  <svg viewBox="0 0 480 250" class="w-full h-auto max-h-[255px] select-none" aria-hidden="true">
    <rect x="6" y="10" width="212" height="230" rx="14" fill="#0d1022" stroke="rgba(165,180,252,0.18)" />
    <text x="22" y="34" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">PLAIN MARKDOWN REPLY</text>
    <text x="22" y="56" fill="#e2e8f0" font-size="12" font-weight="700">常规解释保持静态文本</text>
    <rect x="22" y="72" width="174" height="6" rx="3" fill="rgba(148,163,184,0.3)" />
    <rect x="22" y="86" width="148" height="6" rx="3" fill="rgba(148,163,184,0.2)" />
    <rect x="22" y="100" width="162" height="6" rx="3" fill="rgba(148,163,184,0.2)" />
    <rect x="22" y="126" width="180" height="94" rx="10" fill="#070914" stroke="rgba(165,180,252,0.14)" />
    <text x="34" y="148" fill="#a5b4fc" font-size="10" font-family="JetBrains Mono, monospace">Judgment Gate:</text>
    <text x="34" y="168" fill="#cbd5e1" font-size="10.5">无需交互时不强塞卡片，</text>
    <text x="34" y="186" fill="#cbd5e1" font-size="10.5">守护对话流高信噪比。</text>

    <path d="M224 125 L254 125" stroke="#818cf8" stroke-width="1.8" />
    <polygon points="256,125 249,121 249,129" fill="#818cf8" />

    <rect x="262" y="10" width="212" height="230" rx="14" fill="#12162f" stroke="#818cf8" stroke-width="1.4" />
    <text x="278" y="34" fill="#c7d2fe" font-size="10" font-family="JetBrains Mono, monospace">BESPOKE MICRO-APP</text>
    <text x="278" y="56" fill="#ffffff" font-size="12" font-weight="700">复杂任务按需合成微界面</text>
    <rect x="278" y="72" width="156" height="6" rx="3" fill="rgba(199,210,254,0.35)" />
    <rect x="278" y="92" width="180" height="128" rx="10" fill="rgba(129,140,248,0.11)" stroke="rgba(129,140,248,0.42)" />
    <rect x="290" y="106" width="74" height="26" rx="6" fill="#080a18" stroke="rgba(129,140,248,0.35)" />
    <text x="300" y="123" fill="#ffffff" font-size="10.5" font-family="JetBrains Mono, monospace">TK 18°C</text>
    <rect x="372" y="106" width="74" height="26" rx="6" fill="#080a18" stroke="rgba(255,255,255,0.18)" />
    <text x="383" y="123" fill="#cbd5e1" font-size="10.5" font-family="JetBrains Mono, monospace">SF 15°C</text>
    <line x1="292" y1="152" x2="444" y2="152" stroke="rgba(129,140,248,0.35)" stroke-width="4" stroke-linecap="round" />
    <circle cx="384" cy="152" r="6" fill="#818cf8" />
    <rect x="290" y="172" width="156" height="32" rx="7" fill="rgba(129,140,248,0.22)" />
    <text x="302" y="192" fill="#e0e7ff" font-size="10.5" font-family="JetBrains Mono, monospace">Native Gesture Ready</text>
  </svg>
{:else if variant === 'stream'}
  <svg viewBox="0 0 860 148" class="w-full h-auto max-h-[150px] select-none" aria-hidden="true">
    <rect x="2" y="2" width="856" height="144" rx="14" fill="#0d1022" stroke="rgba(165,180,252,0.18)" />
    <text x="24" y="26" fill="#a5b4fc" font-size="10" font-family="JetBrains Mono, monospace">STREAMING COMPILATION TIMELINE · FIRST INTERACTIVE CONTROL LATENCY</text>
    <text x="24" y="60" fill="#fda4af" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="600">Raw HTML</text>
    <rect x="140" y="44" width="510" height="24" rx="6" fill="rgba(244,63,94,0.12)" stroke="rgba(244,63,94,0.38)" stroke-dasharray="4 3" />
    <text x="156" y="60" fill="#fecdd3" font-size="10.5" font-family="JetBrains Mono, monospace">Blocked until &lt;/style&gt; &amp; &lt;/script&gt; close (No interaction)</text>
    <rect x="660" y="44" width="174" height="24" rx="6" fill="rgba(244,63,94,0.28)" stroke="#fb7185" />
    <text x="676" y="60" fill="#fff1f2" font-size="10.5" font-family="JetBrains Mono, monospace">Late WebView Mount</text>

    <text x="24" y="108" fill="#c7d2fe" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="600">Intelligent UI</text>
    <rect x="140" y="92" width="166" height="25" rx="6" fill="rgba(129,140,248,0.22)" stroke="#818cf8" />
    <text x="154" y="109" fill="#e0e7ff" font-size="10.5" font-family="JetBrains Mono, monospace">Subtree 1 Compiled</text>
    <rect x="314" y="92" width="172" height="25" rx="6" fill="rgba(129,140,248,0.3)" stroke="#818cf8" />
    <text x="328" y="109" fill="#ffffff" font-size="10.5" font-family="JetBrains Mono, monospace">Slider Interactive ✓</text>
    <rect x="494" y="92" width="172" height="25" rx="6" fill="rgba(16,185,129,0.22)" stroke="#34d399" />
    <text x="508" y="109" fill="#d1fae5" font-size="10.5" font-family="JetBrains Mono, monospace">Checklist Live ✓</text>
    <rect x="674" y="92" width="160" height="25" rx="6" fill="rgba(16,185,129,0.28)" stroke="#34d399" />
    <text x="688" y="109" fill="#ecfdf5" font-size="10.5" font-family="JetBrains Mono, monospace">Stream Finalized</text>
  </svg>
{:else if variant === 'sandbox'}
  <svg viewBox="0 0 440 250" class="w-full h-auto max-h-[255px] select-none" aria-hidden="true">
    <rect x="6" y="6" width="428" height="238" rx="16" fill="#0d1022" stroke="rgba(165,180,252,0.22)" />
    <text x="22" y="28" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">DEFENSE-IN-DEPTH BOUNDARY · HOST ISOLATION</text>
    <rect x="22" y="42" width="242" height="184" rx="12" fill="rgba(129,140,248,0.07)" stroke="#818cf8" stroke-dasharray="5 3" />
    <text x="34" y="62" fill="#c7d2fe" font-size="10" font-family="JetBrains Mono, monospace">CLIENT JS SANDBOX</text>
    <rect x="36" y="74" width="214" height="68" rx="9" fill="#070914" stroke="rgba(165,180,252,0.22)" />
    <text x="48" y="96" fill="#ffffff" font-size="11.5" font-weight="700">Pure Local State Runtime</text>
    <text x="48" y="114" fill="#a5b4fc" font-size="10" font-family="JetBrains Mono, monospace">useState · event handlers</text>
    <text x="48" y="130" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">No network · No host storage</text>
    <rect x="36" y="152" width="214" height="60" rx="9" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.38)" />
    <text x="48" y="173" fill="#fda4af" font-size="10" font-family="JetBrains Mono, monospace">AUTOMATED RED-TEAMING</text>
    <text x="48" y="192" fill="#e2e8f0" font-size="10">持续模拟注入与合成数据外泄</text>

    <path d="M264 114 L296 114" stroke="#818cf8" stroke-width="2" />
    <polygon points="298,114 291,110 291,118" fill="#818cf8" />

    <rect x="302" y="42" width="116" height="184" rx="12" fill="#12162f" stroke="rgba(52,211,153,0.45)" />
    <text x="314" y="62" fill="#6ee7b7" font-size="10" font-family="JetBrains Mono, monospace">NATIVE UI</text>
    <rect x="314" y="76" width="92" height="38" rx="7" fill="rgba(255,255,255,0.06)" />
    <text x="326" y="99" fill="#ffffff" font-size="11" font-weight="600">Web App</text>
    <rect x="314" y="124" width="92" height="38" rx="7" fill="rgba(255,255,255,0.06)" />
    <text x="326" y="147" fill="#ffffff" font-size="11" font-weight="600">iOS Native</text>
    <rect x="314" y="172" width="92" height="38" rx="7" fill="rgba(255,255,255,0.06)" />
    <text x="326" y="195" fill="#ffffff" font-size="11" font-weight="600">Android</text>
  </svg>
{:else}
  <svg viewBox="0 0 460 230" class="w-full h-auto max-h-[235px] select-none" aria-hidden="true">
    <rect x="6" y="6" width="448" height="218" rx="16" fill="#0d1022" stroke="rgba(165,180,252,0.2)" />
    <text x="24" y="30" fill="#a5b4fc" font-size="10" font-family="JetBrains Mono, monospace">SERVER CPU OVERHEAD · CODEX PROFILING IMPACT</text>
    <line x1="36" y1="184" x2="424" y2="184" stroke="rgba(165,180,252,0.26)" stroke-width="1.2" />
    <rect x="64" y="54" width="114" height="130" rx="10" fill="rgba(244,63,94,0.2)" stroke="#fb7185" stroke-width="1.4" />
    <text x="121" y="90" text-anchor="middle" fill="#fda4af" font-size="24" font-weight="800" font-family="JetBrains Mono, monospace">&gt;+100%</text>
    <text x="121" y="112" text-anchor="middle" fill="#fecdd3" font-size="10.5">压测算力翻倍</text>
    <text x="121" y="205" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">Early Load Test</text>

    <path d="M190 96 C232 96, 240 152, 282 158" fill="none" stroke="#818cf8" stroke-width="2.4" />
    <polygon points="286,158 279,154 279.5,162" fill="#818cf8" />
    <rect x="194" y="66" width="102" height="22" rx="11" fill="rgba(129,140,248,0.18)" stroke="#818cf8" />
    <text x="245" y="80.5" text-anchor="middle" fill="#e0e7ff" font-size="9.5" font-family="JetBrains Mono, monospace">Codex 数十项优化</text>

    <rect x="296" y="162" width="114" height="22" rx="6" fill="rgba(16,185,129,0.28)" stroke="#34d399" stroke-width="1.4" />
    <text x="353" y="148" text-anchor="middle" fill="#6ee7b7" font-size="21" font-weight="800" font-family="JetBrains Mono, monospace">低个位数%</text>
    <text x="353" y="205" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">Global Rollout</text>
  </svg>
{/if}
