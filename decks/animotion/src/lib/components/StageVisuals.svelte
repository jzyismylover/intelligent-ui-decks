<script lang="ts">
  import compareQuadImg from '../../../../../content/assets/compare-quad.png'

  let {
    variant,
    label = '',
  }: {
    variant: 'cover' | 'evolution' | 'synthesis' | 'compareQuad' | 'ok' | 'no'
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
    <text x="36" y="120" fill="#c7d2fe" font-size="10.5" font-family="JetBrains Mono, monospace">&lt;Slider value=&#123;days&#125; /&gt;</text>
    <text x="36" y="138" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">&lt;Checklist items /&gt;</text>

    <rect x="24" y="184" width="174" height="98" rx="12" fill="rgba(129,140,248,0.1)" stroke="rgba(129,140,248,0.4)" />
    <text x="36" y="205" fill="#c7d2fe" font-size="9.5" font-family="JetBrains Mono, monospace">02 · COMPILER + SANDBOX</text>
    <text x="36" y="227" fill="#ffffff" font-size="11.5" font-weight="700">Incremental AST Patch</text>
    <text x="36" y="246" fill="#cbd5e1" font-size="10" font-family="JetBrains Mono, monospace">0 LLM Round-Trips</text>
    <rect x="36" y="259" width="146" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
    <rect x="36" y="259" width="116" height="6" rx="3" fill="#818cf8" />

    <path d="M111 162 L111 182" stroke="#818cf8" stroke-width="1.6" stroke-dasharray="3 3" />
    <path d="M198 232 L228 232" stroke="#818cf8" stroke-width="1.8" />
    <polygon points="231,232 224,228 224,236" fill="#818cf8" />

    <rect x="234" y="60" width="172" height="222" rx="14" fill="#12162e" stroke="#818cf8" stroke-width="1.4" />
    <text x="248" y="81" fill="#c7d2fe" font-size="9.5" font-family="JetBrains Mono, monospace">03 · NATIVE WIDGET</text>
    <text x="248" y="103" fill="#ffffff" font-size="13" font-weight="700">Tokyo vs. SF</text>
    <rect x="248" y="114" width="144" height="30" rx="7" fill="rgba(129,140,248,0.16)" stroke="rgba(129,140,248,0.38)" />
    <text x="258" y="133" fill="#e0e7ff" font-size="10.5" font-family="JetBrains Mono, monospace">Avg +3.4°C · °C / °F</text>
    <line x1="250" y1="166" x2="388" y2="166" stroke="rgba(255,255,255,0.18)" stroke-width="4" stroke-linecap="round" />
    <line x1="250" y1="166" x2="342" y2="166" stroke="#818cf8" stroke-width="4" stroke-linecap="round" />
    <circle cx="342" cy="166" r="6.5" fill="#ffffff" stroke="#818cf8" stroke-width="2" />
    <rect x="248" y="188" width="144" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
    <circle cx="261" cy="200" r="4.5" fill="none" stroke="#34d399" stroke-width="1.2" />
    <path d="M259 200 L260.5 201.5 L263 198.5" fill="none" stroke="#34d399" stroke-width="1.2" />
    <text x="272" y="204" fill="#e2e8f0" font-size="10">Foldable Umbrella</text>
    <rect x="248" y="218" width="144" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
    <circle cx="261" cy="230" r="4.5" fill="none" stroke="#94a3b8" stroke-width="1.2" />
    <text x="272" y="234" fill="#cbd5e1" font-size="10">Windproof Jacket</text>
    <text x="248" y="266" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">React · SwiftUI · Compose</text>
  </svg>
{:else if variant === 'evolution'}
  <svg viewBox="0 0 1120 176" class="w-full h-auto max-h-[178px] select-none" aria-hidden="true">
    <rect x="4" y="8" width="248" height="160" rx="14" fill="#0d1022" stroke="rgba(148,163,184,0.28)" />
    <text x="22" y="34" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">GEN 01 · STATIC TEXT</text>
    <text x="22" y="60" fill="#ffffff" font-size="16" font-weight="700">Markdown</text>
    <rect x="22" y="76" width="150" height="6" rx="3" fill="rgba(148,163,184,0.34)" />
    <rect x="22" y="90" width="196" height="6" rx="3" fill="rgba(148,163,184,0.22)" />
    <rect x="22" y="104" width="124" height="6" rx="3" fill="rgba(148,163,184,0.22)" />
    <text x="22" y="138" fill="#6ee7b7" font-size="10" font-family="JetBrains Mono, monospace">+ Fast stream · Lowest token</text>
    <text x="22" y="155" fill="#fda4af" font-size="10" font-family="JetBrains Mono, monospace">- Zero local interactivity</text>

    <path d="M258 88 L286 88" stroke="#64748b" stroke-width="2" />
    <polygon points="289,88 282,84 282,92" fill="#64748b" />

    <rect x="294" y="8" width="248" height="160" rx="14" fill="#0d1022" stroke="rgba(148,163,184,0.28)" />
    <text x="312" y="34" fill="#94a3b8" font-size="10" font-family="JetBrains Mono, monospace">GEN 02 · FIXED SCHEMA</text>
    <text x="312" y="60" fill="#ffffff" font-size="16" font-weight="700">Prebuilt Cards</text>
    <rect x="312" y="74" width="98" height="44" rx="8" fill="#070914" stroke="rgba(165,180,252,0.22)" />
    <text x="326" y="100" fill="#cbd5e1" font-size="10" font-family="JetBrains Mono, monospace">Tokyo Card</text>
    <rect x="420" y="74" width="98" height="44" rx="8" fill="#070914" stroke="rgba(165,180,252,0.22)" />
    <text x="438" y="100" fill="#cbd5e1" font-size="10" font-family="JetBrains Mono, monospace">SF Card</text>
    <text x="312" y="138" fill="#6ee7b7" font-size="10" font-family="JetBrains Mono, monospace">+ Native feel · Safe schema</text>
    <text x="312" y="155" fill="#fda4af" font-size="10" font-family="JetBrains Mono, monospace">- Combinatorial query explosion</text>

    <path d="M548 88 L576 88" stroke="#64748b" stroke-width="2" />
    <polygon points="579,88 572,84 572,92" fill="#64748b" />

    <rect x="584" y="8" width="248" height="160" rx="14" fill="#0d1022" stroke="rgba(244,63,94,0.38)" />
    <text x="602" y="34" fill="#fda4af" font-size="10" font-family="JetBrains Mono, monospace">GEN 03 · UNCONSTRAINED</text>
    <text x="602" y="60" fill="#ffffff" font-size="16" font-weight="700">Raw HTML+CSS+JS</text>
    <rect x="602" y="74" width="212" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
    <text x="614" y="94" fill="#1e293b" font-size="10" font-family="JetBrains Mono, monospace">&lt;style&gt;28 lines...&lt;/style&gt;</text>
    <text x="614" y="109" fill="#475569" font-size="9.5" font-family="JetBrains Mono, monospace">Bright WebView iframe</text>
    <text x="602" y="138" fill="#6ee7b7" font-size="10" font-family="JetBrains Mono, monospace">+ Full expressive power</text>
    <text x="602" y="155" fill="#fda4af" font-size="10" font-family="JetBrains Mono, monospace">- Token bloat · WebView · Risk</text>

    <path d="M838 88 L866 88" stroke="#818cf8" stroke-width="2.4" />
    <polygon points="869,88 862,83.5 862,92.5" fill="#818cf8" />

    <rect x="874" y="8" width="242" height="160" rx="14" fill="rgba(129,140,248,0.12)" stroke="#818cf8" stroke-width="1.6" />
    <text x="892" y="34" fill="#c7d2fe" font-size="10" font-family="JetBrains Mono, monospace">OPENAI · DEC 2026</text>
    <text x="892" y="60" fill="#ffffff" font-size="16" font-weight="800">Intelligent UI</text>
    <rect x="892" y="74" width="206" height="44" rx="8" fill="#12162e" stroke="rgba(129,140,248,0.5)" />
    <text x="904" y="94" fill="#e0e7ff" font-size="10" font-family="JetBrains Mono, monospace">MD + 受限组件 + useState</text>
    <text x="904" y="109" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">Compiled -&gt; Native Primitives</text>
    <text x="892" y="138" fill="#6ee7b7" font-size="10" font-family="JetBrains Mono, monospace">+ Streaming · Native · Safe</text>
    <text x="892" y="155" fill="#c7d2fe" font-size="10" font-family="JetBrains Mono, monospace">+ -30.2% Tokens vs Raw HTML</text>
  </svg>
{:else if variant === 'synthesis'}
  <svg viewBox="0 0 1080 96" class="w-full h-auto max-h-[96px] select-none" aria-hidden="true">
    <rect x="4" y="12" width="224" height="72" rx="12" fill="#0d1022" stroke="rgba(148,163,184,0.28)" />
    <text x="20" y="38" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">FROM MARKDOWN</text>
    <text x="20" y="62" fill="#e2e8f0" font-size="13" font-weight="700">流式紧凑度</text>

    <text x="254" y="55" fill="#818cf8" font-size="22" font-weight="700" text-anchor="middle">+</text>

    <rect x="280" y="12" width="234" height="72" rx="12" fill="#0d1022" stroke="rgba(148,163,184,0.28)" />
    <text x="296" y="38" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">FROM PREBUILT CARDS</text>
    <text x="296" y="62" fill="#e2e8f0" font-size="13" font-weight="700">原生设计系统约束</text>

    <text x="540" y="55" fill="#818cf8" font-size="22" font-weight="700" text-anchor="middle">+</text>

    <rect x="566" y="12" width="224" height="72" rx="12" fill="#0d1022" stroke="rgba(148,163,184,0.28)" />
    <text x="582" y="38" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">FROM RAW HTML/JS</text>
    <text x="582" y="62" fill="#e2e8f0" font-size="13" font-weight="700">本地状态交互能力</text>

    <text x="816" y="55" fill="#818cf8" font-size="22" font-weight="700" text-anchor="middle">=</text>

    <rect x="842" y="12" width="234" height="72" rx="12" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="1.5" />
    <text x="858" y="38" fill="#c7d2fe" font-size="9.5" font-family="JetBrains Mono, monospace">INTELLIGENT UI DSL</text>
    <text x="858" y="62" fill="#ffffff" font-size="12.5" font-weight="800">MD + 受限组件 + useState</text>
  </svg>
{:else if variant === 'compareQuad'}
  <figure class="m-0 rounded-2xl border border-indigo-300/30 bg-[#070914] p-2 shadow-2xl shadow-black/60 overflow-hidden">
    <div class="w-full h-[458px] flex items-center justify-center rounded-xl bg-[#05060f] overflow-hidden">
      <img
        src={compareQuadImg}
        alt="Four-way rendered comparison: Markdown, Prebuilt Cards, Raw HTML bright WebView iframe, and Intelligent UI native dark micro-app"
        class="w-full h-full object-contain block"
      />
    </div>
  </figure>
{/if}
