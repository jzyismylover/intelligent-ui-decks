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
      { id: 'layer', label: breeze ? '防风薄外套（旧金山海风/雾）' : '轻薄针织衫', hi: breeze },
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
    }, 90)
  }

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current) }, [])

  const visibleCode = sourceSnippet.slice(0, Math.max(12, Math.floor((sourceSnippet.length * progress) / 100)))

  return (
    <div className="grid grid-cols-12 gap-4 mt-2">
      <div className="col-span-5 rounded-xl border border-[#d6d3cb] bg-[#f7f6f2] p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="mono text-[10.5px] font-bold uppercase tracking-wider text-[#1d4ed8]">MDX / JSX Stream</span>
            <button
              onClick={replay}
              className="mono text-[11px] px-2.5 py-0.5 rounded bg-[#141413] text-white cursor-pointer hover:bg-[#1d4ed8]"
            >
              {progress < 100 ? `Compiling ${progress}%` : '▶ 回放流式输出'}
            </button>
          </div>
          <pre className="!m-0 !text-[10.5px] whitespace-pre-wrap">{visibleCode}{progress < 100 ? '▍' : ''}</pre>
        </div>
        <div className="mt-3">
          <div className="flex justify-between mono text-[10px] text-[#5f5e59] mb-1">
            <span>React Local State Runtime</span>
            <span>{progress}% · 0 LLM Calls</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#e5e2da] overflow-hidden">
            <div className="h-full bg-[#1d4ed8] transition-all duration-100" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="col-span-7 rounded-xl border-2 border-[#141413] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#e5e2da]">
          <div>
            <div className="font-bold text-sm text-[#141413]">Tokyo vs. San Francisco</div>
            <div className="mono text-[11px] font-semibold text-[#dc2626]">Tokyo avg {avgDiff} warmer ({days} days)</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex border border-[#141413] rounded overflow-hidden mono text-xs">
              <button
                onClick={() => setUnit('C')}
                className={`px-2.5 py-0.5 cursor-pointer ${unit === 'C' ? 'bg-[#141413] text-white font-bold' : 'bg-white text-[#141413]'}`}
              >°C</button>
              <button
                onClick={() => setUnit('F')}
                className={`px-2.5 py-0.5 cursor-pointer ${unit === 'F' ? 'bg-[#141413] text-white font-bold' : 'bg-white text-[#141413]'}`}
              >°F</button>
            </div>
            <label className="flex items-center gap-1.5 mono text-xs font-semibold">
              <span>{days}d</span>
              <input type="range" min={1} max={5} value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-20 accent-[#1d4ed8]" />
            </label>
          </div>
        </div>

        <table className="!text-xs mb-3">
          <thead>
            <tr><th>Day</th><th>Tokyo</th><th>San Francisco</th><th>Diff</th></tr>
          </thead>
          <tbody>
            {slice.map((r) => (
              <tr key={r.day}>
                <td className="mono font-semibold">{r.day}</td>
                <td><strong className="text-[#dc2626]">{fmt(r.tkHi)}</strong> / {fmt(r.tkLo)} <span className="text-[#78716c]">({r.tkCond})</span></td>
                <td><strong className="text-[#1d4ed8]">{fmt(r.sfHi)}</strong> / {fmt(r.sfLo)} <span className="text-[#78716c]">({r.sfCond})</span></td>
                <td className="mono text-[#047857] font-semibold">+{unit === 'C' ? r.tkHi - r.sfHi : Math.round(((r.tkHi - r.sfHi) * 9) / 5)}°{unit}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid grid-cols-12 gap-3 items-center">
          <div className="col-span-8 flex flex-wrap gap-1.5">
            {packing.map((item) => (
              <button
                key={item.id}
                onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                className={`px-2 py-1 rounded border text-[11px] cursor-pointer transition ${
                  checked[item.id]
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 line-through'
                    : item.hi
                      ? 'bg-amber-50 border-amber-500 text-amber-900'
                      : 'bg-[#f7f6f2] border-[#d6d3cb] text-[#292524]'
                }`}
              >
                {checked[item.id] ? '✓ ' : '○ '}{item.label}
              </button>
            ))}
          </div>
          <div className="col-span-4 rounded-lg border border-[#141413] bg-[#f7f6f2] p-2.5 flex items-center justify-between">
            <div>
              <div className="mono text-[10px] text-[#5f5e59]">Cookie Stand</div>
              <div className="mono text-sm font-bold">${cookies * 2}</div>
            </div>
            <button
              onClick={() => setCookies((c) => c + 1)}
              className="px-2.5 py-1 rounded bg-[#dc2626] text-white font-bold text-[11px] cursor-pointer hover:bg-red-700"
            >
              Sell ({cookies})
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
