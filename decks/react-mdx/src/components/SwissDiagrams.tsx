import React from 'react'

export function SwissStatusBadge({
  state,
  label,
}: {
  state: 'ok' | 'no'
  label: string
}) {
  if (state === 'ok') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-[#047857] border border-emerald-600/35 whitespace-nowrap">
        <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {label}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-red-50 text-[#dc2626] border border-red-600/30 whitespace-nowrap">
      <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5 5L9 9M9 5L5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}

export function SwissSchematic({
  variant,
}: {
  variant: 'cover' | 'anatomy' | 'stream' | 'sandbox' | 'cpu'
}) {
  if (variant === 'cover') {
    return (
      <svg viewBox="0 0 430 315" className="w-full h-auto max-h-[320px] select-none" aria-hidden="true">
        <rect x="4" y="4" width="422" height="307" rx="6" fill="#f5f3ec" stroke="#121211" strokeWidth="1.4" />
        <line x1="4" y1="38" x2="426" y2="38" stroke="#121211" strokeWidth="1" />
        <rect x="18" y="16" width="10" height="10" fill="#1e40af" />
        <text x="36" y="25" fill="#121211" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FIG 01 · RESPONSE TO INTERFACE ARCHITECTURE
        </text>

        {/* Left MDX Spec */}
        <rect x="22" y="54" width="174" height="106" rx="4" fill="#141413" />
        <text x="34" y="74" fill="#93c5fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          01 · MDX STREAM
        </text>
        <text x="34" y="96" fill="#f5f5f4" fontSize="10" fontFamily="JetBrains Mono, monospace">
          const [d, setD] = 3;
        </text>
        <text x="34" y="114" fill="#bfdbfe" fontSize="10" fontFamily="JetBrains Mono, monospace">
          &lt;Slider value=&#123;d&#125; /&gt;
        </text>
        <text x="34" y="132" fill="#a8a29e" fontSize="10" fontFamily="JetBrains Mono, monospace">
          &lt;Checklist items /&gt;
        </text>

        {/* Compiler Box */}
        <rect x="22" y="182" width="174" height="108" rx="4" fill="#fffdf9" stroke="#121211" strokeWidth="1.2" />
        <rect x="22" y="182" width="174" height="4" fill="#1e40af" />
        <text x="34" y="204" fill="#1e40af" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          02 · AST COMPILER
        </text>
        <text x="34" y="224" fill="#121211" fontSize="11.5" fontWeight="700">
          Whitelist + Sandbox
        </text>
        <text x="34" y="242" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          0ms Local State Update
        </text>
        <rect x="34" y="258" width="148" height="6" fill="#e7e5dd" />
        <rect x="34" y="258" width="112" height="6" fill="#1e40af" />

        <line x1="109" y1="160" x2="109" y2="182" stroke="#121211" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="196" y1="236" x2="228" y2="236" stroke="#dc2626" strokeWidth="1.8" />
        <polygon points="231,236 224,232 224,240" fill="#dc2626" />

        {/* Right Native Widget Sheet */}
        <rect x="234" y="54" width="174" height="236" rx="4" fill="#fffdf9" stroke="#1e40af" strokeWidth="1.6" />
        <text x="248" y="75" fill="#1e40af" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          03 · NATIVE RENDERER
        </text>
        <text x="248" y="98" fill="#121211" fontSize="13" fontWeight="800">
          Tokyo vs. SF · 5d
        </text>
        <rect x="248" y="110" width="146" height="28" rx="3" fill="#eff6ff" stroke="#1e40af" />
        <text x="256" y="128" fill="#1e40af" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          Avg +3.3°C · °C | °F
        </text>
        <line x1="250" y1="162" x2="390" y2="162" stroke="#d6d3cb" strokeWidth="4" />
        <line x1="250" y1="162" x2="342" y2="162" stroke="#1e40af" strokeWidth="4" />
        <circle cx="342" cy="162" r="6" fill="#fffdf9" stroke="#121211" strokeWidth="2" />
        <rect x="248" y="186" width="146" height="24" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
        <text x="258" y="202" fill="#121211" fontSize="10">
          ✓ Foldable Umbrella
        </text>
        <rect x="248" y="216" width="146" height="24" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
        <text x="258" y="232" fill="#57534e" fontSize="10">
          ○ Windproof Jacket
        </text>
        <text x="248" y="272" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Web · iOS · Android Native
        </text>
      </svg>
    )
  }

  if (variant === 'anatomy') {
    return (
      <svg viewBox="0 0 470 250" className="w-full h-auto max-h-[255px] select-none" aria-hidden="true">
        <rect x="4" y="10" width="208" height="230" rx="5" fill="#f5f3ec" stroke="#d6d3cb" strokeWidth="1.3" />
        <text x="18" y="34" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          MODE A · STATIC MARKDOWN
        </text>
        <text x="18" y="56" fill="#121211" fontSize="12" fontWeight="800">
          常规问答保持静态阅读流
        </text>
        <rect x="18" y="70" width="172" height="6" rx="2" fill="#a8a29e" />
        <rect x="18" y="84" width="146" height="6" rx="2" fill="#d6d3cb" />
        <rect x="18" y="98" width="158" height="6" rx="2" fill="#d6d3cb" />
        <rect x="18" y="124" width="180" height="96" rx="4" fill="#fffdf9" stroke="#d6d3cb" />
        <text x="30" y="146" fill="#121211" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          Judgment Filter:
        </text>
        <text x="30" y="166" fill="#44403c" fontSize="10.5">
          简单解释不硬塞卡片，
        </text>
        <text x="30" y="184" fill="#44403c" fontSize="10.5">
          保持对话高信噪比。
        </text>

        <line x1="218" y1="125" x2="248" y2="125" stroke="#dc2626" strokeWidth="1.8" />
        <polygon points="251,125 244,121 244,129" fill="#dc2626" />

        <rect x="256" y="10" width="208" height="230" rx="5" fill="#fffdf9" stroke="#121211" strokeWidth="1.5" />
        <rect x="256" y="10" width="208" height="5" fill="#1e40af" />
        <text x="270" y="34" fill="#1e40af" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          MODE B · CONTENT + INTERFACE
        </text>
        <text x="270" y="56" fill="#121211" fontSize="12" fontWeight="800">
          复杂任务合成内联微应用
        </text>
        <rect x="270" y="70" width="150" height="6" rx="2" fill="#a8a29e" />
        <rect x="270" y="90" width="180" height="130" rx="4" fill="#eff6ff" stroke="#1e40af" />
        <rect x="282" y="104" width="74" height="26" rx="3" fill="#fffdf9" stroke="#1e40af" />
        <text x="292" y="121" fill="#121211" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          TK 18°C
        </text>
        <rect x="364" y="104" width="74" height="26" rx="3" fill="#fffdf9" stroke="#d6d3cb" />
        <text x="374" y="121" fill="#57534e" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          SF 15°C
        </text>
        <line x1="284" y1="150" x2="436" y2="150" stroke="#bfdbfe" strokeWidth="4" />
        <circle cx="378" cy="150" r="6" fill="#1e40af" />
        <rect x="282" y="172" width="156" height="32" rx="3" fill="#121211" />
        <text x="296" y="192" fill="#fffdf9" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Sandbox State · 0 LLM
        </text>
      </svg>
    )
  }

  if (variant === 'stream') {
    return (
      <svg viewBox="0 0 860 144" className="w-full h-auto max-h-[146px] select-none" aria-hidden="true">
        <rect x="2" y="2" width="856" height="140" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.2" />
        <text x="22" y="25" fill="#57534e" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FIG 02 · STREAMING TIME-TO-INTERACTIVE (RAW HTML BLOCKING VS. INCREMENTAL AST PATCHING)
        </text>
        <text x="22" y="58" fill="#dc2626" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          Raw HTML
        </text>
        <rect x="138" y="42" width="512" height="24" rx="3" fill="#fef2f2" stroke="#dc2626" strokeDasharray="4 3" />
        <text x="154" y="58" fill="#991b1b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Blocked waiting for &lt;/style&gt; + full DOM + &lt;/script&gt; closure
        </text>
        <rect x="658" y="42" width="178" height="24" rx="3" fill="#dc2626" />
        <text x="674" y="58" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Late Hydrate &amp; Mount
        </text>

        <text x="22" y="106" fill="#1e40af" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          Intelligent UI
        </text>
        <rect x="138" y="90" width="166" height="24" rx="3" fill="#dbeafe" stroke="#1e40af" />
        <text x="152" y="106" fill="#1e3a8a" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          AST Subtree 1 Ready
        </text>
        <rect x="312" y="90" width="172" height="24" rx="3" fill="#1e40af" />
        <text x="326" y="106" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Slider Interactive ✓
        </text>
        <rect x="492" y="90" width="172" height="24" rx="3" fill="#047857" />
        <text x="506" y="106" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Checklist Patched ✓
        </text>
        <rect x="672" y="90" width="164" height="24" rx="3" fill="#121211" />
        <text x="688" y="106" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Stream Complete
        </text>
      </svg>
    )
  }

  if (variant === 'sandbox') {
    return (
      <svg viewBox="0 0 440 250" className="w-full h-auto max-h-[255px] select-none" aria-hidden="true">
        <rect x="4" y="6" width="432" height="238" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.3" />
        <text x="20" y="28" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          FIG 03 · ISOLATED SANDBOX PERIMETER &amp; NATIVE BRIDGE
        </text>
        <rect x="20" y="42" width="244" height="184" rx="4" fill="#fffdf9" stroke="#1e40af" strokeWidth="1.4" strokeDasharray="5 3" />
        <text x="32" y="62" fill="#1e40af" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          ISOLATED CLIENT SANDBOX
        </text>
        <rect x="34" y="74" width="216" height="68" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
        <text x="46" y="95" fill="#121211" fontSize="11.5" fontWeight="800">
          Local State Engine
        </text>
        <text x="46" y="113" fill="#1e40af" fontSize="10" fontFamily="JetBrains Mono, monospace">
          useState · pure callbacks
        </text>
        <text x="46" y="129" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          No fetch() · No host credentials
        </text>
        <rect x="34" y="152" width="216" height="60" rx="3" fill="#fef2f2" stroke="#dc2626" />
        <text x="46" y="173" fill="#dc2626" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          AUTOMATED RED-TEAMING
        </text>
        <text x="46" y="192" fill="#292524" fontSize="10">
          自动化红队拦截注入与数据外泄
        </text>

        <line x1="264" y1="116" x2="296" y2="116" stroke="#121211" strokeWidth="1.8" />
        <polygon points="299,116 292,112 292,120" fill="#121211" />

        <rect x="302" y="42" width="118" height="184" rx="4" fill="#fffdf9" stroke="#121211" strokeWidth="1.4" />
        <rect x="302" y="42" width="118" height="5" fill="#047857" />
        <text x="314" y="64" fill="#047857" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          NATIVE UI
        </text>
        <rect x="314" y="78" width="94" height="38" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
        <text x="326" y="101" fill="#121211" fontSize="11" fontWeight="700">
          Web React
        </text>
        <rect x="314" y="126" width="94" height="38" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
        <text x="326" y="149" fill="#121211" fontSize="11" fontWeight="700">
          iOS Native
        </text>
        <rect x="314" y="174" width="94" height="38" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
        <text x="326" y="197" fill="#121211" fontSize="11" fontWeight="700">
          Android
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 460 230" className="w-full h-auto max-h-[235px] select-none" aria-hidden="true">
      <rect x="4" y="6" width="452" height="218" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.3" />
      <text x="22" y="29" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        FIG 04 · SERVER CPU OVERHEAD REDUCTION VIA CODEX PROFILING
      </text>
      <line x1="34" y1="184" x2="426" y2="184" stroke="#121211" strokeWidth="1.4" />

      <rect x="64" y="54" width="114" height="130" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
      <text x="121" y="92" textAnchor="middle" fill="#dc2626" fontSize="24" fontWeight="900" fontFamily="JetBrains Mono, monospace">
        &gt;+100%
      </text>
      <text x="121" y="114" textAnchor="middle" fill="#7f1d1d" fontSize="10.5" fontWeight="600">
        早期压测开销翻倍
      </text>
      <text x="121" y="205" textAnchor="middle" fill="#57534e" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Early Load Test
      </text>

      <path d="M190 96 C234 96, 240 152, 282 158" fill="none" stroke="#1e40af" strokeWidth="2.2" />
      <polygon points="286,158 279,154 279.5,162" fill="#1e40af" />
      <rect x="194" y="64" width="102" height="22" rx="3" fill="#1e40af" />
      <text x="245" y="79" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Codex 热路径剖析
      </text>

      <rect x="296" y="162" width="114" height="22" rx="3" fill="#d1fae5" stroke="#047857" strokeWidth="1.5" />
      <text x="353" y="148" textAnchor="middle" fill="#047857" fontSize="21" fontWeight="900" fontFamily="JetBrains Mono, monospace">
        低个位数%
      </text>
      <text x="353" y="205" textAnchor="middle" fill="#57534e" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Production Launch
      </text>
    </svg>
  )
}
