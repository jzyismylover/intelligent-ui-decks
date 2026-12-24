import React from 'react'
import compareQuadImg from '../../../../content/assets/compare-quad.png'

export function QuadComparisonVisual() {
  return (
    <figure className="m-0 rounded-lg border border-[#121211] bg-[#0b101b] overflow-hidden shadow-sm">
      <img
        src={compareQuadImg}
        alt="Tokyo vs. San Francisco 5-day weather comparison across Markdown, Prebuilt Card JSON, Raw HTML, and Intelligent UI"
        className="w-full h-auto max-h-[388px] object-contain block mx-auto"
      />
      <figcaption className="px-3.5 py-2 bg-[#f5f3ec] border-t border-[#121211] flex flex-wrap items-center justify-between gap-2 mono text-[10.5px] text-[#44403c] tabular">
        <span>content/assets/compare-quad.png · Job codex-261221172020-b2ab1e</span>
        <span className="text-[#1e40af] font-bold">Intelligent UI 比 Raw HTML 省 30.2% 字符和估算 Token</span>
      </figcaption>
    </figure>
  )
}

export function NativeRendererDiagram() {
  return (
    <svg viewBox="0 0 470 250" className="w-full h-auto max-h-[256px] select-none" aria-hidden="true">
      <rect x="4" y="4" width="462" height="242" rx="5" fill="#f5f3ec" stroke="#121211" strokeWidth="1.3" />
      <text x="20" y="25" fill="#57534e" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        FIG 05 · UNIFIED UI TREE -&gt; PLATFORM-NATIVE RENDERERS
      </text>

      <rect x="20" y="40" width="136" height="88" rx="4" fill="#141413" />
      <text x="34" y="61" fill="#93c5fd" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
        UI TREE JSON
      </text>
      <text x="34" y="80" fill="#f5f5f4" fontSize="9" fontFamily="JetBrains Mono, monospace">&lt;Card&gt;</text>
      <text x="42" y="96" fill="#bfdbfe" fontSize="9" fontFamily="JetBrains Mono, monospace">&lt;Toggle /&gt;</text>
      <text x="42" y="112" fill="#a8a29e" fontSize="9" fontFamily="JetBrains Mono, monospace">&lt;Slider /&gt;</text>

      <line x1="156" y1="62" x2="202" y2="54" stroke="#1e40af" strokeWidth="1.5" />
      <line x1="156" y1="84" x2="202" y2="95" stroke="#1e40af" strokeWidth="1.5" />
      <line x1="156" y1="106" x2="202" y2="136" stroke="#1e40af" strokeWidth="1.5" />

      <rect x="206" y="38" width="244" height="33" rx="3" fill="#fffdf9" stroke="#1e40af" strokeWidth="1.3" />
      <text x="220" y="59" fill="#121211" fontSize="11" fontWeight="800">React (Web)</text>
      <text x="436" y="59" textAnchor="end" fill="#1e40af" fontSize="9" fontFamily="JetBrains Mono, monospace">Design Tokens</text>

      <rect x="206" y="79" width="244" height="33" rx="3" fill="#fffdf9" stroke="#047857" strokeWidth="1.3" />
      <text x="220" y="100" fill="#121211" fontSize="11" fontWeight="800">SwiftUI (iOS)</text>
      <text x="436" y="100" textAnchor="end" fill="#047857" fontSize="9" fontFamily="JetBrains Mono, monospace">Dynamic Type</text>

      <rect x="206" y="120" width="244" height="33" rx="3" fill="#fffdf9" stroke="#121211" strokeWidth="1.3" />
      <text x="220" y="141" fill="#121211" fontSize="11" fontWeight="800">Jetpack Compose (Android)</text>
      <text x="436" y="141" textAnchor="end" fill="#57534e" fontSize="9" fontFamily="JetBrains Mono, monospace">A11y Native</text>

      <rect x="20" y="142" width="136" height="90" rx="4" fill="#eff6ff" stroke="#1e40af" />
      <text x="34" y="164" fill="#1e40af" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">OTA HOT UPDATE</text>
      <text x="34" y="184" fill="#121211" fontSize="10" fontWeight="700">规则独立下发</text>
      <text x="34" y="201" fill="#44403c" fontSize="9.2">不用等商店审核</text>
      <text x="34" y="217" fill="#44403c" fontSize="9.2">免全量发版周期</text>

      <rect x="206" y="168" width="244" height="64" rx="4" fill="#fef2f2" stroke="#dc2626" strokeDasharray="4 2" />
      <text x="220" y="188" fill="#dc2626" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">REJECTED: MOBILE WEBVIEW</text>
      <text x="220" y="206" fill="#7f1d1d" fontSize="9.5">启动慢 · 嵌套滚动发涩 · 吃内存偶发闪退</text>
      <text x="220" y="221" fill="#991b1b" fontSize="9">字体 / 暗黑模式 / 安全区老和气泡对不齐</text>
    </svg>
  )
}
