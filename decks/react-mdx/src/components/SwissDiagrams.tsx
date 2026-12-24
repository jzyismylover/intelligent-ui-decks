import React from 'react'

export function SwissStatusBadge({
  state,
  label,
}: {
  state: 'ok' | 'no' | 'warn'
  label: string
}) {
  if (state === 'ok') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-50 text-[#047857] border border-emerald-600/35 whitespace-nowrap">
        <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {label}
      </span>
    )
  }
  if (state === 'warn') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-amber-50 text-[#92400e] border border-amber-600/35 whitespace-nowrap">
        <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 2.2L12.2 11.4H1.8L7 2.2Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
          <path d="M7 5.8V8.4M7 10.1H7.01" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
        {label}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-red-50 text-[#dc2626] border border-red-600/30 whitespace-nowrap">
      <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5 5L9 9M9 5L5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}

function CoverSchematic() {
  return (
    <svg viewBox="0 0 430 320" className="w-full h-auto max-h-[330px] select-none" aria-hidden="true">
      <rect x="4" y="4" width="422" height="312" rx="6" fill="#f5f3ec" stroke="#121211" strokeWidth="1.4" />
      <line x1="4" y1="36" x2="426" y2="36" stroke="#121211" strokeWidth="1" />
      <rect x="18" y="15" width="9" height="9" fill="#1e40af" />
      <text x="34" y="23" fill="#121211" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        FIG 01 · THREE-MODULE INTELLIGENT UI ARCHITECTURE
      </text>

      <rect x="20" y="50" width="174" height="110" rx="4" fill="#141413" />
      <text x="32" y="70" fill="#93c5fd" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        01 · STREAMING COMPILER
      </text>
      <text x="32" y="92" fill="#f5f5f4" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        const [d, setD] = 3;
      </text>
      <text x="32" y="110" fill="#bfdbfe" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        &lt;Slider value=&#123;d&#125; /&gt;
      </text>
      <text x="32" y="128" fill="#a8a29e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        &lt;Checklist pending /&gt;
      </text>
      <rect x="32" y="140" width="148" height="5" fill="#292524" />
      <rect x="32" y="140" width="110" height="5" fill="#3b82f6" />

      <rect x="20" y="180" width="174" height="118" rx="4" fill="#fffdf9" stroke="#121211" strokeWidth="1.2" />
      <rect x="20" y="180" width="174" height="4" fill="#1e40af" />
      <text x="32" y="202" fill="#1e40af" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        02 · CLIENT SANDBOX
      </text>
      <text x="32" y="222" fill="#121211" fontSize="11.5" fontWeight="800">
        Isolated Reconciler
      </text>
      <text x="32" y="240" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        setState -&gt; 0 LLM RTT
      </text>
      <text x="32" y="258" fill="#047857" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        State Slot Preserved
      </text>
      <rect x="32" y="270" width="148" height="14" rx="2" fill="#fef2f2" stroke="#dc2626" />
      <text x="40" y="280.5" fill="#dc2626" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        AUTOMATED RED-TEAMING
      </text>

      <line x1="107" y1="160" x2="107" y2="180" stroke="#121211" strokeWidth="1.4" strokeDasharray="3 3" />
      <line x1="194" y1="238" x2="226" y2="238" stroke="#dc2626" strokeWidth="1.8" />
      <polygon points="229,238 222,234 222,242" fill="#dc2626" />

      <rect x="234" y="50" width="176" height="248" rx="4" fill="#fffdf9" stroke="#1e40af" strokeWidth="1.6" />
      <text x="248" y="71" fill="#1e40af" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        03 · NATIVE RENDERER
      </text>
      <text x="248" y="94" fill="#121211" fontSize="13" fontWeight="800">
        Tokyo vs. SF · 5d
      </text>
      <rect x="248" y="106" width="148" height="28" rx="3" fill="#eff6ff" stroke="#1e40af" />
      <text x="256" y="124" fill="#1e40af" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        Avg +3.4°C · °C | °F
      </text>
      <line x1="250" y1="156" x2="392" y2="156" stroke="#d6d3cb" strokeWidth="4" />
      <line x1="250" y1="156" x2="342" y2="156" stroke="#1e40af" strokeWidth="4" />
      <circle cx="342" cy="156" r="6" fill="#fffdf9" stroke="#121211" strokeWidth="2" />
      <rect x="248" y="178" width="148" height="26" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
      <circle cx="262" cy="191" r="5" fill="#047857" />
      <path d="M259.5 191L261.2 192.8L264.6 189.2" stroke="#fff" strokeWidth="1.4" fill="none" />
      <text x="274" y="195" fill="#121211" fontSize="10">Compact Umbrella</text>
      <rect x="248" y="212" width="148" height="26" rx="3" fill="#f5f3ec" stroke="#d6d3cb" strokeDasharray="3 2" />
      <rect x="258" y="221" width="96" height="8" rx="2" fill="#d6d3cb" />
      <text x="248" y="264" fill="#57534e" fontSize="9" fontFamily="JetBrains Mono, monospace">
        React · SwiftUI · Compose
      </text>
      <text x="248" y="280" fill="#047857" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        OTA Ready · Zero WebView
      </text>
    </svg>
  )
}

function EvolutionSchematic() {
  return (
    <svg viewBox="0 0 920 198" className="w-full h-auto max-h-[205px] select-none" aria-hidden="true">
      <rect x="2" y="2" width="916" height="194" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.2" />
      <text x="20" y="24" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        FIG 02 · THREE HISTORICAL GENERATIONS &amp; WHY EACH HIT A CEILING
      </text>

      <rect x="20" y="38" width="268" height="140" rx="4" fill="#fffdf9" stroke="#a8a29e" strokeWidth="1.2" />
      <text x="34" y="60" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">GEN 1 · STATIC TEXT</text>
      <text x="34" y="82" fill="#121211" fontSize="14" fontWeight="800">Markdown</text>
      <rect x="34" y="96" width="240" height="6" rx="2" fill="#d6d3cb" />
      <rect x="34" y="109" width="204" height="6" rx="2" fill="#d6d3cb" />
      <rect x="34" y="122" width="224" height="6" rx="2" fill="#d6d3cb" />
      <text x="34" y="150" fill="#047857" fontSize="10" fontWeight="600">+ 吐字飞快 / 最省 Token (~485)</text>
      <text x="34" y="167" fill="#dc2626" fontSize="10" fontWeight="600">- 死表一张：想改单位或天数得重问</text>

      <line x1="288" y1="108" x2="322" y2="108" stroke="#121211" strokeWidth="1.5" />
      <polygon points="325,108 318,104 318,112" fill="#121211" />

      <rect x="326" y="38" width="268" height="140" rx="4" fill="#fffdf9" stroke="#121211" strokeWidth="1.2" />
      <text x="340" y="60" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">GEN 2 · FIXED SCHEMA</text>
      <text x="340" y="82" fill="#121211" fontSize="14" fontWeight="800">Prebuilt Cards</text>
      <rect x="340" y="94" width="114" height="38" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
      <text x="352" y="117" fill="#121211" fontSize="10" fontFamily="JetBrains Mono, monospace">Tokyo Card</text>
      <rect x="466" y="94" width="114" height="38" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
      <text x="488" y="117" fill="#121211" fontSize="10" fontFamily="JetBrains Mono, monospace">SF Card</text>
      <text x="340" y="150" fill="#047857" fontSize="10" fontWeight="600">+ 卡片精致 / 安全边界清楚</text>
      <text x="340" y="167" fill="#dc2626" fontSize="10" fontWeight="600">- Schema 写死：硬塞两张单城卡</text>

      <line x1="594" y1="108" x2="628" y2="108" stroke="#121211" strokeWidth="1.5" />
      <polygon points="631,108 624,104 624,112" fill="#121211" />

      <rect x="632" y="38" width="268" height="140" rx="4" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.4" />
      <text x="646" y="60" fill="#dc2626" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">GEN 3 · UNCONSTRAINED</text>
      <text x="646" y="82" fill="#121211" fontSize="14" fontWeight="800">Raw HTML + CSS + JS</text>
      <rect x="646" y="94" width="240" height="38" rx="3" fill="#fff" stroke="#fca5a5" strokeDasharray="4 2" />
      <text x="658" y="117" fill="#991b1b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">&lt;style&gt; 28 lines &lt;/style&gt; + iframe</text>
      <text x="646" y="150" fill="#047857" fontSize="10" fontWeight="600">+ 理论上什么都能画，支持交互</text>
      <text x="646" y="167" fill="#dc2626" fontSize="10" fontWeight="600">- 肥大难流式 / 手机 WebView 割裂</text>
    </svg>
  )
}

function SynthesisSchematic() {
  return (
    <svg viewBox="0 0 470 120" className="w-full h-auto max-h-[126px] select-none" aria-hidden="true">
      <rect x="2" y="2" width="466" height="116" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.2" />
      <rect x="14" y="14" width="128" height="44" rx="3" fill="#fffdf9" stroke="#a8a29e" />
      <text x="78" y="33" textAnchor="middle" fill="#121211" fontSize="10.5" fontWeight="700">Markdown</text>
      <text x="78" y="48" textAnchor="middle" fill="#57534e" fontSize="9">紧凑流式语法</text>

      <rect x="171" y="14" width="128" height="44" rx="3" fill="#fffdf9" stroke="#1e40af" strokeWidth="1.3" />
      <text x="235" y="33" textAnchor="middle" fill="#1e40af" fontSize="10.5" fontWeight="700">Constrained JSX</text>
      <text x="235" y="48" textAnchor="middle" fill="#57534e" fontSize="9">受限组件与设计系统</text>

      <rect x="328" y="14" width="128" height="44" rx="3" fill="#fffdf9" stroke="#047857" strokeWidth="1.3" />
      <text x="392" y="33" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">useState JS</text>
      <text x="392" y="48" textAnchor="middle" fill="#57534e" fontSize="9">本地即时交互</text>

      <line x1="78" y1="58" x2="78" y2="72" stroke="#121211" strokeWidth="1.2" />
      <line x1="235" y1="58" x2="235" y2="72" stroke="#121211" strokeWidth="1.2" />
      <line x1="392" y1="58" x2="392" y2="72" stroke="#121211" strokeWidth="1.2" />
      <line x1="78" y1="72" x2="392" y2="72" stroke="#121211" strokeWidth="1.2" />
      <line x1="235" y1="72" x2="235" y2="80" stroke="#1e40af" strokeWidth="1.6" />

      <rect x="78" y="80" width="314" height="28" rx="3" fill="#1e40af" />
      <text x="235" y="98" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        INTELLIGENT UI · -30.2% vs Raw HTML
      </text>
    </svg>
  )
}

function CompilerSchematic() {
  return (
    <svg viewBox="0 0 470 252" className="w-full h-auto max-h-[260px] select-none" aria-hidden="true">
      <rect x="4" y="4" width="462" height="244" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.3" />
      <text x="20" y="26" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        FIG 03 · SERVER CPU OVERHEAD &amp; DUAL-ARTIFACT PIPELINE
      </text>

      <rect x="20" y="40" width="430" height="58" rx="4" fill="#fffdf9" stroke="#d6d3cb" />
      <rect x="30" y="51" width="96" height="36" rx="3" fill="#141413" />
      <text x="78" y="67" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="JetBrains Mono, monospace">LLM Tokens</text>
      <text x="78" y="80" textAnchor="middle" fill="#f5f5f4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">unclosed JSX</text>

      <line x1="126" y1="69" x2="146" y2="69" stroke="#121211" strokeWidth="1.4" />
      <polygon points="149,69 143,65.5 143,72.5" fill="#121211" />

      <rect x="150" y="51" width="136" height="36" rx="3" fill="#dbeafe" stroke="#1e40af" />
      <text x="218" y="67" textAnchor="middle" fill="#1e3a8a" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">Incremental AST</text>
      <text x="218" y="80" textAnchor="middle" fill="#1e40af" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Auto-close + Whitelist</text>

      <line x1="286" y1="62" x2="310" y2="56" stroke="#1e40af" strokeWidth="1.3" />
      <line x1="286" y1="76" x2="310" y2="82" stroke="#047857" strokeWidth="1.3" />
      <rect x="312" y="47" width="128" height="20" rx="2" fill="#eff6ff" stroke="#1e40af" />
      <text x="376" y="60.5" textAnchor="middle" fill="#1e40af" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">UI Tree JSON + Prefetch</text>
      <rect x="312" y="71" width="128" height="20" rx="2" fill="#ecfdf5" stroke="#047857" />
      <text x="376" y="84.5" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Sandboxed JS Bundle</text>

      <line x1="34" y1="210" x2="436" y2="210" stroke="#121211" strokeWidth="1.4" />
      <rect x="64" y="114" width="112" height="96" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
      <text x="120" y="148" textAnchor="middle" fill="#dc2626" fontSize="22" fontWeight="900" fontFamily="JetBrains Mono, monospace">&gt;+100%</text>
      <text x="120" y="168" textAnchor="middle" fill="#7f1d1d" fontSize="10" fontWeight="600">早期压测 CPU 翻倍</text>
      <text x="120" y="229" textAnchor="middle" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Early Load Test</text>

      <path d="M188 148 C232 148, 240 184, 282 190" fill="none" stroke="#1e40af" strokeWidth="2.1" />
      <polygon points="286,190 279,186 279.5,194" fill="#1e40af" />
      <rect x="190" y="120" width="110" height="22" rx="3" fill="#1e40af" />
      <text x="245" y="134.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace">并发 Codex 优化</text>

      <rect x="294" y="190" width="118" height="20" rx="3" fill="#d1fae5" stroke="#047857" strokeWidth="1.5" />
      <text x="353" y="178" textAnchor="middle" fill="#047857" fontSize="19" fontWeight="900" fontFamily="JetBrains Mono, monospace">低个位数%</text>
      <text x="353" y="229" textAnchor="middle" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Production Launch</text>
    </svg>
  )
}

function SandboxSchematic() {
  return (
    <svg viewBox="0 0 460 236" className="w-full h-auto max-h-[242px] select-none" aria-hidden="true">
      <rect x="4" y="4" width="452" height="228" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.3" />
      <text x="20" y="25" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        FIG 04 · ISOLATED CLIENT SANDBOX &amp; AUTO RED-TEAM
      </text>

      <rect x="20" y="38" width="268" height="178" rx="4" fill="#fffdf9" stroke="#1e40af" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="34" y="57" fill="#1e40af" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        MINIMAL-API SANDBOX BOUNDARY
      </text>
      <rect x="34" y="68" width="240" height="68" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
      <text x="46" y="88" fill="#121211" fontSize="11.5" fontWeight="800">轻量 Reconciler + 状态引擎</text>
      <text x="46" y="106" fill="#1e40af" fontSize="9.5" fontFamily="JetBrains Mono, monospace">useState · pure event handlers</text>
      <text x="46" y="123" fill="#047857" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">Emits minimal patches · 0 LLM RTT</text>

      <rect x="34" y="147" width="240" height="58" rx="3" fill="#fef2f2" stroke="#dc2626" />
      <text x="46" y="166" fill="#dc2626" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">AUTOMATED RED-TEAMING</text>
      <text x="46" y="183" fill="#292524" fontSize="9.5">提示注入 · 沙箱逃逸 · 数据外泄</text>
      <text x="46" y="197" fill="#991b1b" fontSize="8.8" fontFamily="JetBrains Mono, monospace">No DOM / Cookie / Storage / Network</text>

      <line x1="288" y1="102" x2="316" y2="102" stroke="#121211" strokeWidth="1.6" />
      <polygon points="319,102 312,98 312,106" fill="#121211" />
      <line x1="319" y1="124" x2="291" y2="124" stroke="#1e40af" strokeWidth="1.6" />
      <polygon points="288,124 295,120 295,128" fill="#1e40af" />

      <rect x="322" y="38" width="118" height="178" rx="4" fill="#fffdf9" stroke="#121211" strokeWidth="1.3" />
      <rect x="322" y="38" width="118" height="5" fill="#047857" />
      <text x="334" y="59" fill="#047857" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">HOST BRIDGE</text>
      <rect x="334" y="72" width="94" height="38" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
      <text x="381" y="89" textAnchor="middle" fill="#121211" fontSize="10" fontWeight="700">Blocked</text>
      <text x="381" y="102" textAnchor="middle" fill="#dc2626" fontSize="8.5" fontFamily="JetBrains Mono, monospace">fetch() / DOM</text>
      <rect x="334" y="121" width="94" height="38" rx="3" fill="#eff6ff" stroke="#1e40af" />
      <text x="381" y="138" textAnchor="middle" fill="#1e40af" fontSize="10" fontWeight="700">Allowed</text>
      <text x="381" y="151" textAnchor="middle" fill="#1e3a8a" fontSize="8.5" fontFamily="JetBrains Mono, monospace">UI patches</text>
      <rect x="334" y="170" width="94" height="34" rx="3" fill="#ecfdf5" stroke="#047857" />
      <text x="381" y="191" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">User Events</text>
    </svg>
  )
}

export function SwissSchematic({
  variant,
}: {
  variant: 'cover' | 'evolution' | 'synthesis' | 'compiler' | 'sandbox'
}) {
  if (variant === 'cover') return <CoverSchematic />
  if (variant === 'evolution') return <EvolutionSchematic />
  if (variant === 'synthesis') return <SynthesisSchematic />
  if (variant === 'compiler') return <CompilerSchematic />
  return <SandboxSchematic />
}
