<script lang="ts">
  let {
    variant,
  }: {
    variant: 'cpu' | 'sandbox' | 'native'
  } = $props()
</script>

{#if variant === 'cpu'}
  <svg viewBox="0 0 460 250" class="w-full h-auto max-h-[255px] select-none" aria-hidden="true">
    <rect x="6" y="6" width="448" height="238" rx="16" fill="#0d1022" stroke="rgba(165,180,252,0.2)" />
    <text x="24" y="30" fill="#a5b4fc" font-size="10" font-family="JetBrains Mono, monospace">SERVER CPU OVERHEAD · CODEX PROFILING IMPACT</text>
    <line x1="36" y1="196" x2="424" y2="196" stroke="rgba(165,180,252,0.26)" stroke-width="1.2" />

    <rect x="64" y="58" width="114" height="138" rx="10" fill="rgba(244,63,94,0.2)" stroke="#fb7185" stroke-width="1.4" />
    <text x="121" y="96" text-anchor="middle" fill="#fda4af" font-size="24" font-weight="800" font-family="JetBrains Mono, monospace">&gt;+100%</text>
    <text x="121" y="118" text-anchor="middle" fill="#fecdd3" font-size="10.5">压测 CPU 翻倍</text>
    <text x="121" y="136" text-anchor="middle" fill="#fda4af" font-size="9" font-family="JetBrains Mono, monospace">Hot-path parsing</text>
    <text x="121" y="218" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">Early Load Test</text>

    <path d="M190 100 C232 100, 240 160, 282 168" fill="none" stroke="#818cf8" stroke-width="2.4" />
    <polygon points="286,168 279,164 279.5,172" fill="#818cf8" />
    <rect x="188" y="68" width="116" height="24" rx="12" fill="rgba(129,140,248,0.18)" stroke="#818cf8" />
    <text x="246" y="83.5" text-anchor="middle" fill="#e0e7ff" font-size="9.5" font-family="JetBrains Mono, monospace">并发 Codex Agent</text>

    <rect x="296" y="174" width="114" height="22" rx="6" fill="rgba(16,185,129,0.28)" stroke="#34d399" stroke-width="1.4" />
    <text x="353" y="158" text-anchor="middle" fill="#6ee7b7" font-size="20" font-weight="800" font-family="JetBrains Mono, monospace">低个位数%</text>
    <text x="353" y="218" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">Global Rollout</text>
  </svg>
{:else if variant === 'sandbox'}
  <svg viewBox="0 0 460 274" class="w-full h-auto max-h-[276px] select-none" aria-hidden="true">
    <rect x="6" y="6" width="448" height="262" rx="16" fill="#0d1022" stroke="rgba(165,180,252,0.22)" />
    <text x="22" y="28" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">ISOLATED SANDBOX · MINIMAL API · RED-TEAM GATE</text>

    <rect x="22" y="42" width="270" height="222" rx="12" fill="rgba(129,140,248,0.08)" stroke="#818cf8" stroke-dasharray="5 3" stroke-width="1.3" />
    <text x="36" y="62" fill="#c7d2fe" font-size="10" font-family="JetBrains Mono, monospace">CLIENT SANDBOX RUNTIME</text>

    <rect x="36" y="74" width="242" height="62" rx="9" fill="#070914" stroke="rgba(165,180,252,0.24)" />
    <text x="48" y="96" fill="#ffffff" font-size="11.5" font-weight="700">Custom Reconciler + useState</text>
    <text x="48" y="114" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">Minimal API · State patches only</text>
    <text x="48" y="128" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono, monospace">0 LLM RTT on local interactions</text>

    <rect x="36" y="146" width="242" height="44" rx="9" fill="#070914" stroke="rgba(244,63,94,0.3)" />
    <text x="48" y="165" fill="#fda4af" font-size="9.5" font-family="JetBrains Mono, monospace">BLOCKED HOST CAPABILITIES</text>
    <text x="48" y="181" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">DOM · Cookie · Storage · Arbitrary Net</text>

    <rect x="36" y="200" width="242" height="52" rx="9" fill="rgba(244,63,94,0.12)" stroke="rgba(244,63,94,0.42)" />
    <text x="48" y="220" fill="#fda4af" font-size="9.5" font-family="JetBrains Mono, monospace">AUTOMATED RED-TEAMING</text>
    <text x="48" y="238" fill="#e2e8f0" font-size="9.5">Prompt Injection · Escape · Exfiltration</text>

    <path d="M292 106 L326 106" stroke="#818cf8" stroke-width="2" />
    <polygon points="328,106 321,102 321,110" fill="#818cf8" />
    <path d="M326 132 L292 132" stroke="#34d399" stroke-width="1.8" stroke-dasharray="3 2" />
    <polygon points="290,132 297,128 297,136" fill="#34d399" />
    <text x="309" y="96" text-anchor="middle" fill="#a5b4fc" font-size="8" font-family="JetBrains Mono, monospace">patch</text>
    <text x="309" y="146" text-anchor="middle" fill="#6ee7b7" font-size="8" font-family="JetBrains Mono, monospace">event</text>

    <rect x="330" y="42" width="108" height="222" rx="12" fill="#12162f" stroke="rgba(52,211,153,0.45)" />
    <text x="344" y="64" fill="#6ee7b7" font-size="10" font-family="JetBrains Mono, monospace">HOST SHELL</text>
    <rect x="342" y="80" width="84" height="44" rx="7" fill="rgba(255,255,255,0.06)" />
    <text x="384" y="106" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">UI Tree</text>
    <rect x="342" y="138" width="84" height="44" rx="7" fill="rgba(255,255,255,0.06)" />
    <text x="384" y="164" text-anchor="middle" fill="#cbd5e1" font-size="10">Message Bus</text>
    <rect x="342" y="196" width="84" height="44" rx="7" fill="rgba(16,185,129,0.14)" stroke="rgba(52,211,153,0.35)" />
    <text x="384" y="222" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="600">Verified</text>
  </svg>
{:else if variant === 'native'}
  <svg viewBox="0 0 470 286" class="w-full h-auto max-h-[290px] select-none" aria-hidden="true">
    <rect x="6" y="6" width="458" height="274" rx="16" fill="#0d1022" stroke="rgba(165,180,252,0.22)" />
    <text x="22" y="28" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">UNIFIED UI TREE -&gt; PLATFORM-NATIVE RENDERERS</text>

    <rect x="22" y="96" width="114" height="90" rx="12" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="1.4" />
    <text x="79" y="130" text-anchor="middle" fill="#c7d2fe" font-size="10" font-family="JetBrains Mono, monospace">SHARED</text>
    <text x="79" y="150" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">UI Tree</text>
    <text x="79" y="168" text-anchor="middle" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">JSON + OTA Rules</text>

    <path d="M136 122 C164 122, 164 76, 196 76" fill="none" stroke="#818cf8" stroke-width="1.8" />
    <path d="M136 141 L196 141" fill="none" stroke="#818cf8" stroke-width="1.8" />
    <path d="M136 160 C164 160, 164 206, 196 206" fill="none" stroke="#818cf8" stroke-width="1.8" />

    <rect x="198" y="48" width="142" height="52" rx="10" fill="#12162f" stroke="rgba(129,140,248,0.45)" />
    <text x="212" y="71" fill="#ffffff" font-size="12" font-weight="700">React (Web)</text>
    <text x="212" y="88" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">DOM + Design System</text>

    <rect x="198" y="115" width="142" height="52" rx="10" fill="#12162f" stroke="rgba(52,211,153,0.45)" />
    <text x="212" y="138" fill="#ffffff" font-size="12" font-weight="700">SwiftUI (iOS)</text>
    <text x="212" y="155" fill="#6ee7b7" font-size="9.5" font-family="JetBrains Mono, monospace">Native gestures · A11y</text>

    <rect x="198" y="182" width="142" height="52" rx="10" fill="#12162f" stroke="rgba(52,211,153,0.45)" />
    <text x="212" y="205" fill="#ffffff" font-size="12" font-weight="700">Compose (Android)</text>
    <text x="212" y="222" fill="#6ee7b7" font-size="9.5" font-family="JetBrains Mono, monospace">60fps scroll · Dark UI</text>

    <rect x="358" y="48" width="90" height="186" rx="10" fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.4)" stroke-dasharray="4 3" />
    <text x="403" y="74" text-anchor="middle" fill="#fda4af" font-size="9" font-family="JetBrains Mono, monospace">NO WEBVIEW</text>
    <line x1="376" y1="86" x2="430" y2="86" stroke="rgba(244,63,94,0.35)" />
    <text x="403" y="112" text-anchor="middle" fill="#fecdd3" font-size="9.5">启动慢</text>
    <text x="403" y="140" text-anchor="middle" fill="#fecdd3" font-size="9.5">滚动割裂</text>
    <text x="403" y="168" text-anchor="middle" fill="#fecdd3" font-size="9.5">高内存</text>
    <text x="403" y="196" text-anchor="middle" fill="#fecdd3" font-size="9.5">偶发崩溃</text>
    <line x1="370" y1="100" x2="436" y2="212" stroke="rgba(244,63,94,0.45)" stroke-width="1.6" />

    <text x="22" y="262" fill="#6ee7b7" font-size="9.5" font-family="JetBrains Mono, monospace">OTA 热更新下发原语样式/映射规则 · 免全量 App Store / Play 发版</text>
  </svg>
{/if}
