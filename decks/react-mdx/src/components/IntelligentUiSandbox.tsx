import React, { useEffect, useMemo, useRef, useState } from 'react'

const forecast = [
  { day: 'Mon', tkHi: 18, tkLo: 11, tkCond: 'Sunny', sfHi: 15, sfLo: 9, sfCond: 'Partly Cloudy' },
  { day: 'Tue', tkHi: 20, tkLo: 12, tkCond: 'Clear', sfHi: 14, sfLo: 9, sfCond: 'Foggy' },
  { day: 'Wed', tkHi: 17, tkLo: 10, tkCond: 'Light Rain', sfHi: 16, sfLo: 10, sfCond: 'Breezy' },
  { day: 'Thu', tkHi: 19, tkLo: 12, tkCond: 'Cloudy', sfHi: 17, sfLo: 11, sfCond: 'Sunny' },
  { day: 'Fri', tkHi: 21, tkLo: 13, tkCond: 'Sunny', sfHi: 16, sfLo: 10, sfCond: 'Partly Cloudy' },
]

const sourceSnippet = `const [unit, setUnit] = useState('C');
const [days, setDays] = useState(3);
const [n, setN] = useState(10);

<Grid cols={2}>
  <Toggle options={['C','F']} value={unit} />
  <Slider min={1} max={5} value={days} />
</Grid>
<Badge>Tokyo avg {diff} warmer</Badge>
<Checklist items={packing(days)} />
<Button onClick={() => setN(n + 1)}>
  Sell a cookie ({n})
</Button>`

export function IntelligentUiSandbox() {
  const [unit, setUnit] = useState<'C' | 'F'>('C')
  const [days, setDays] = useState(3)
  const [cookies, setCookies] = useState(10)
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [progress, setProgress] = useState(100)
  const timerRef = useRef<number | null>(null)

  const fmt = (c: number) => (unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)
  const slice = useMemo(() => forecast.slice(0, days), [days])
  const avgDiff = useMemo(() => {
    const tk = slice.reduce((s, r) => s + r.tkHi, 0) / slice.length
    const sf = slice.reduce((s, r) => s + r.sfHi, 0) / slice.length
    const d = tk - sf
    return unit === 'C' ? `+${d.toFixed(1)}°C` : `+${((d * 9) / 5).toFixed(1)}°F`
  }, [slice, unit])

  const packing = useMemo(() => {
    const rain = slice.some((r) => r.tkCond.includes('Rain'))
    const breeze = slice.some((r) => r.sfCond.includes('Fog') || r.sfCond.includes('Breezy'))
    return [
      { id: 'tops', label: `透气上衣 × ${days}`, hi: false },
      { id: 'layer', label: breeze ? '防风薄外套（SF 海雾）' : '轻薄针织衫', hi: breeze },
      { id: 'rain', label: rain ? '折叠伞（东京周三小雨）' : '太阳镜', hi: rain },
      { id: 'shoes', label: days >= 4 ? '步行鞋 + 备用袜 × 4' : '轻量运动鞋', hi: false },
    ]
  }, [slice, days])

  const replay = () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    setProgress(10)
    timerRef.current = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (timerRef.current) window.clearInterval(timerRef.current)
          return 100
        }
        return Math.min(100, p + 8)
      })
    }, 85)
  }

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    },
    []
  )

  const visibleCode = sourceSnippet.slice(
    0,
    Math.max(12, Math.floor((sourceSnippet.length * progress) / 100))
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-2 tabular">
      <div className="md:col-span-5 rounded-lg border border-[#d6d3cb] bg-[#f5f3ec] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="mono text-[10.5px] font-bold uppercase tracking-wider text-[#1e40af]">
              MDX / JSX Stream
            </span>
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1.5 mono text-[11px] px-2.5 py-0.5 rounded bg-[#121211] text-white cursor-pointer hover:bg-[#1e40af] whitespace-nowrap"
            >
              <svg className="w-2.5 h-2.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <polygon points="4,3 13,8 4,13" />
              </svg>
              <span>{progress < 100 ? `Compiling ${progress}%` : '回放流式输出'}</span>
            </button>
          </div>
          <pre className="!m-0 !text-[10.5px] !p-3 whitespace-pre-wrap">
            {visibleCode}
            {progress < 100 ? '▍' : ''}
          </pre>
        </div>
        <div className="mt-2.5">
          <div className="flex justify-between mono text-[10px] text-[#57534e] mb-1">
            <span>React Local State Sandbox</span>
            <span>{progress}% · 0 LLM Calls</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#dedad0] overflow-hidden">
            <div
              className="h-full bg-[#1e40af] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="md:col-span-7 rounded-lg border border-[#121211] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#e5e2da]">
          <div>
            <div className="font-bold text-sm text-[#121211]">Tokyo vs. San Francisco</div>
            <div className="mono text-[11px] font-semibold text-[#1e40af]">
              Tokyo avg {avgDiff} warmer ({days}-day window)
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex border border-[#121211] rounded overflow-hidden mono text-xs">
              <button
                type="button"
                onClick={() => setUnit('C')}
                className={`px-2.5 py-0.5 cursor-pointer ${
                  unit === 'C' ? 'bg-[#121211] text-white font-bold' : 'bg-white text-[#121211]'
                }`}
              >
                °C
              </button>
              <button
                type="button"
                onClick={() => setUnit('F')}
                className={`px-2.5 py-0.5 cursor-pointer ${
                  unit === 'F' ? 'bg-[#121211] text-white font-bold' : 'bg-white text-[#121211]'
                }`}
              >
                °F
              </button>
            </div>
            <label className="flex items-center gap-1.5 mono text-xs font-semibold">
              <span className="w-5 text-right">{days}d</span>
              <input
                type="range"
                min={1}
                max={5}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-20 accent-[#1e40af]"
              />
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="!text-xs mb-2.5">
            <thead>
              <tr>
                <th>Day</th>
                <th>Tokyo</th>
                <th>San Francisco</th>
                <th>Hi Δ</th>
              </tr>
            </thead>
            <tbody>
              {slice.map((r) => (
                <tr key={r.day}>
                  <td className="mono font-semibold !py-1.5">{r.day}</td>
                  <td className="!py-1.5">
                    <strong className="text-[#121211]">{fmt(r.tkHi)}</strong> / {fmt(r.tkLo)}{' '}
                    <span className="text-[#57534e]">({r.tkCond})</span>
                  </td>
                  <td className="!py-1.5">
                    <strong className="text-[#1e40af]">{fmt(r.sfHi)}</strong> / {fmt(r.sfLo)}{' '}
                    <span className="text-[#57534e]">({r.sfCond})</span>
                  </td>
                  <td className="mono text-[#047857] font-semibold !py-1.5">
                    +{unit === 'C' ? r.tkHi - r.sfHi : Math.round(((r.tkHi - r.sfHi) * 9) / 5)}°{unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-8 flex flex-wrap gap-1.5">
            {packing.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] cursor-pointer transition ${
                  checked[item.id]
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900 line-through'
                    : item.hi
                      ? 'bg-blue-50 border-[#1e40af] text-[#1e3a8a]'
                      : 'bg-[#f5f3ec] border-[#d6d3cb] text-[#292524]'
                }`}
              >
                <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
                  {checked[item.id] && (
                    <path d="M4.5 7.2L6.3 9L9.6 5.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  )}
                </svg>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="md:col-span-4 rounded-lg border border-[#121211] bg-[#f5f3ec] p-2 flex items-center justify-between gap-2">
            <div>
              <div className="mono text-[10px] text-[#57534e]">Cookie Stand</div>
              <div className="mono text-sm font-bold">${cookies * 2}</div>
            </div>
            <button
              type="button"
              onClick={() => setCookies((c) => c + 1)}
              className="px-2.5 py-1 rounded bg-[#1e40af] text-white font-bold text-[11px] cursor-pointer hover:bg-blue-800 whitespace-nowrap"
            >
              Sell ({cookies})
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
