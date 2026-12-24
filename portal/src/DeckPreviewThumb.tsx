import React from 'react'

export type DeckSlug = 'slidev' | 'animotion' | 'react-mdx' | 'marp'

export function StatusPill({
  state,
  label,
}: {
  state: 'yes' | 'partial' | 'no'
  label: string
}) {
  if (state === 'yes') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/12 text-emerald-300 border border-emerald-400/30 whitespace-nowrap">
        <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5.2 8.2L7.1 10.1L10.8 6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </span>
    )
  }
  if (state === 'partial') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/12 text-amber-200 border border-amber-400/30 whitespace-nowrap">
        <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
          <path d="M5.2 8H10.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {label}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-zinc-800/90 text-zinc-400 border border-white/15 whitespace-nowrap">
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.7 5.7L10.3 10.3M10.3 5.7L5.7 10.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}

export function ArrowUpRightIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DownloadIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3.2V10.4M8 10.4L5.3 7.7M8 10.4L10.7 7.7M3.5 12.8H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DeckPreviewThumb({ slug }: { slug: DeckSlug }) {
  if (slug === 'slidev') {
    return (
      <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-[#070b14] relative select-none" aria-hidden="true">
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <defs>
            <radialGradient id="svGlow" cx="82%" cy="18%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#070b14" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="180" fill="#070b14" />
          <rect width="320" height="180" fill="url(#svGlow)" />
          <g stroke="rgba(148,163,184,0.1)" strokeWidth="0.7">
            <line x1="0" y1="36" x2="320" y2="36" />
            <line x1="186" y1="0" x2="186" y2="180" />
          </g>
          <rect x="20" y="16" width="76" height="12" rx="6" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.45)" strokeWidth="0.8" />
          <text x="27" y="24.5" fill="#7dd3fc" fontSize="6.5" fontFamily="monospace">OBSIDIAN · VUE 3</text>
          <text x="20" y="58" fill="#f8fafc" fontSize="14" fontWeight="800">How OpenAI Built</text>
          <text x="20" y="75" fill="#38bdf8" fontSize="14" fontWeight="800">Intelligent UI</text>
          <rect x="20" y="88" width="138" height="4.5" rx="2" fill="rgba(148,163,184,0.34)" />
          <rect x="20" y="97" width="108" height="4.5" rx="2" fill="rgba(148,163,184,0.2)" />
          {/* Blueprint right schematic */}
          <rect x="198" y="46" width="104" height="110" rx="8" fill="#0d1424" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
          <text x="207" y="60" fill="#38bdf8" fontSize="6.2" fontFamily="monospace">AST -&gt; NATIVE UI</text>
          <rect x="207" y="68" width="86" height="24" rx="4" fill="#060912" stroke="rgba(148,163,184,0.2)" />
          <text x="213" y="79" fill="#bae6fd" fontSize="6" fontFamily="monospace">&lt;Slider min=1 max=5/&gt;</text>
          <text x="213" y="87" fill="#64748b" fontSize="5.5" fontFamily="monospace">const [d, setD] = 3</text>
          <rect x="207" y="100" width="86" height="46" rx="5" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.3)" />
          <circle cx="238" cy="115" r="4" fill="#38bdf8" />
          <line x1="215" y1="115" x2="285" y2="115" stroke="rgba(56,189,248,0.4)" strokeWidth="2" />
          <rect x="215" y="128" width="32" height="10" rx="3" fill="#38bdf8" />
          <rect x="253" y="128" width="30" height="10" rx="3" fill="rgba(148,163,184,0.2)" />
          <text x="20" y="158" fill="#64748b" fontSize="6.5" fontFamily="monospace">01 / 13 · SHIKI MAGIC MOVE</text>
        </svg>
      </div>
    )
  }

  if (slug === 'animotion') {
    return (
      <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-[#070812] relative select-none" aria-hidden="true">
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <defs>
            <radialGradient id="amGlow" cx="25%" cy="22%" r="65%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#070812" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="180" fill="#070812" />
          <rect width="320" height="180" fill="url(#amGlow)" />
          <rect x="20" y="18" width="88" height="12" rx="6" fill="rgba(129,140,248,0.16)" stroke="rgba(129,140,248,0.45)" strokeWidth="0.8" />
          <text x="27" y="26.5" fill="#c7d2fe" fontSize="6.3" fontFamily="monospace">KINETIC STAGE · SVELTE 5</text>
          <text x="20" y="56" fill="#ffffff" fontSize="14.5" fontWeight="700">Spatial Auto-Animate</text>
          <text x="20" y="72" fill="#a5b4fc" fontSize="11.5" fontWeight="600">4-Stage Pipeline Choreography</text>
          {/* 4 connected stage nodes */}
          {[0, 1, 2, 3].map((idx) => {
            const x = 20 + idx * 72
            const active = idx === 1
            return (
              <g key={idx}>
                {idx < 3 && <line x1={x + 62} y1="115" x2={x + 72} y2="115" stroke="#818cf8" strokeWidth="1.2" strokeDasharray="2 2" />}
                <rect
                  x={x}
                  y="92"
                  width="62"
                  height="48"
                  rx="8"
                  fill={active ? 'rgba(129,140,248,0.2)' : 'rgba(17,20,38,0.85)'}
                  stroke={active ? '#818cf8' : 'rgba(255,255,255,0.12)'}
                  strokeWidth={active ? '1.3' : '0.8'}
                />
                <text x={x + 8} y="106" fill="#a5b4fc" fontSize="6" fontFamily="monospace">0{idx + 1}</text>
                <rect x={x + 8} y="114" width="42" height="4.5" rx="2" fill="#e2e8f0" />
                <rect x={x + 8} y="123" width="30" height="3.5" rx="1.5" fill="rgba(148,163,184,0.45)" />
              </g>
            )
          })}
          <rect x="20" y="154" width="280" height="2.5" rx="1.2" fill="rgba(255,255,255,0.1)" />
          <rect x="20" y="154" width="110" height="2.5" rx="1.2" fill="#818cf8" />
        </svg>
      </div>
    )
  }

  if (slug === 'react-mdx') {
    return (
      <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-[#f5f3ec] relative select-none" aria-hidden="true">
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect width="320" height="180" fill="#f5f3ec" />
          <g stroke="rgba(18,18,17,0.08)" strokeWidth="0.7">
            <line x1="0" y1="24" x2="320" y2="24" />
            <line x1="96" y1="24" x2="96" y2="180" />
            <line x1="0" y1="158" x2="320" y2="158" />
          </g>
          <circle cx="18" cy="12" r="3.2" fill="#1e40af" />
          <text x="27" y="14.5" fill="#121211" fontSize="6.5" fontFamily="monospace" fontWeight="700">SWISS GRID · REACT 19 + MDX</text>
          <text x="18" y="64" fill="#1e40af" fontSize="28" fontWeight="900" fontFamily="monospace">01</text>
          <line x1="18" y1="74" x2="76" y2="74" stroke="#dc2626" strokeWidth="2" />
          <text x="18" y="88" fill="#57534e" fontSize="6.5" fontFamily="monospace">FIXED 16:9</text>
          <text x="18" y="98" fill="#57534e" fontSize="6.5" fontFamily="monospace">SCALED STAGE</text>
          <rect x="112" y="40" width="190" height="104" rx="4" fill="#fffdf9" stroke="#121211" strokeWidth="1.2" />
          <text x="124" y="60" fill="#121211" fontSize="12.5" fontWeight="800">Content + Interface</text>
          <rect x="124" y="70" width="164" height="1" fill="#d6d3cb" />
          <rect x="124" y="80" width="76" height="50" rx="3" fill="#f5f3ec" stroke="#d6d3cb" />
          <rect x="208" y="80" width="80" height="50" rx="3" fill="#eff6ff" stroke="#1e40af" />
          <rect x="216" y="92" width="48" height="5" rx="2" fill="#1e40af" />
          <rect x="216" y="103" width="62" height="4" rx="2" fill="#64748b" />
          <rect x="216" y="114" width="32" height="9" rx="2" fill="#121211" />
        </svg>
      </div>
    )
  }

  return (
    <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-[#faf6ee] relative select-none" aria-hidden="true">
      <svg viewBox="0 0 320 180" className="w-full h-full">
        <rect width="320" height="180" fill="#faf6ee" />
        <rect width="320" height="5" fill="#b84a27" />
        <text x="22" y="28" fill="#b84a27" fontSize="6.5" fontFamily="monospace" fontWeight="700">WARM MONOGRAPH · MARP + PPTX</text>
        <text x="22" y="54" fill="#1c1714" fontSize="15.5" fontFamily="Georgia, serif" fontWeight="700">How OpenAI Built</text>
        <text x="22" y="73" fill="#1c1714" fontSize="15.5" fontFamily="Georgia, serif" fontStyle="italic">Intelligent UI in ChatGPT</text>
        <line x1="22" y1="84" x2="298" y2="84" stroke="#ddd3c5" strokeWidth="1" />
        <rect x="22" y="96" width="132" height="58" rx="6" fill="#fffdf8" stroke="#ddd3c5" />
        <rect x="22" y="96" width="3.5" height="58" fill="#b84a27" />
        <text x="33" y="113" fill="#b84a27" fontSize="14" fontFamily="Georgia, serif" fontWeight="700">-30.2%</text>
        <rect x="33" y="122" width="96" height="4" rx="2" fill="#8a7e72" opacity="0.45" />
        <rect x="33" y="131" width="74" height="4" rx="2" fill="#8a7e72" opacity="0.3" />
        <rect x="166" y="96" width="132" height="58" rx="6" fill="#fffdf8" stroke="#ddd3c5" />
        <rect x="166" y="96" width="3.5" height="58" fill="#1f5a60" />
        <text x="177" y="113" fill="#1f5a60" fontSize="12" fontFamily="Georgia, serif" fontWeight="700">HTML + .PPTX</text>
        <rect x="177" y="122" width="96" height="4" rx="2" fill="#1f5a60" opacity="0.35" />
        <rect x="177" y="131" width="68" height="4" rx="2" fill="#1f5a60" opacity="0.22" />
      </svg>
    </div>
  )
}
