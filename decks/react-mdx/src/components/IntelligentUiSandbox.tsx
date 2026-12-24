import React, { useEffect, useMemo, useRef, useState } from 'react'

type StreamStage = 1 | 2 | 3

interface ForecastRow {
  day: string
  tkHi: number
  tkLo: number
  tkCond: string
  sfHi: number
  sfLo: number
  sfCond: string
}

const FORECAST: ForecastRow[] = [
  { day: 'Mon', tkHi: 18, tkLo: 11, tkCond: 'Sunny', sfHi: 15, sfLo: 9, sfCond: 'Partly Cloudy' },
  { day: 'Tue', tkHi: 20, tkLo: 12, tkCond: 'Clear', sfHi: 14, sfLo: 9, sfCond: 'Foggy' },
  { day: 'Wed', tkHi: 17, tkLo: 10, tkCond: 'Light Rain', sfHi: 16, sfLo: 10, sfCond: 'Breezy' },
  { day: 'Thu', tkHi: 19, tkLo: 12, tkCond: 'Cloudy', sfHi: 17, sfLo: 11, sfCond: 'Sunny' },
  { day: 'Fri', tkHi: 21, tkLo: 13, tkCond: 'Sunny', sfHi: 16, sfLo: 10, sfCond: 'Partly Cloudy' },
]

const STAGE_CHUNKS: Record<StreamStage, string> = {
  1: `// Chunk #1 · Header & KPI Summary
const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);

<Header title="Tokyo vs. San Francisco" />
<Summary avgHighDelta="+3.4°C" />`,
  2: `// Chunk #2 · Forecast Table Mounted
// <Checklist /> pending -> Skeleton (CLS=0)
<Toggle options={['C', 'F']} value={unit} />
<Slider min={1} max={5} value={days} />
<Table rows={forecast.slice(0, days)} />
<Checklist status="pending_ast" />`,
  3: `// Chunk #3 · Checklist & Cookie Stand Ready
// Existing state slots preserved by key
<Checklist items={packing(days)} />
<Card title="Cookie Stand Calculator">
  const [n, setN] = useState(10);
  <Button onClick={() => setN(n + 1)}>
    Sell a cookie ({n})
  </Button>
</Card>`,
}

const STAGE_LABELS: Record<StreamStage, string> = {
  1: 'Stage 1 · 头部与 KPI',
  2: 'Stage 2 · 表格就绪 / 骨架占位',
  3: 'Stage 3 · 完整清单已挂载',
}

function StreamSourcePanel({
  stage,
  onReplay,
  onSelectStage,
  isPlaying,
}: {
  stage: StreamStage
  onReplay: () => void
  onSelectStage: (s: StreamStage) => void
  isPlaying: boolean
}) {
  const pct = stage === 1 ? 34 : stage === 2 ? 68 : 100
  return (
    <div className="md:col-span-5 rounded-lg border border-[#d6d3cb] bg-[#f5f3ec] p-3.5 flex flex-col justify-between gap-2.5">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="mono text-[10.5px] font-bold uppercase tracking-wider text-[#1e40af]">
            MDX / JSX Stream
          </span>
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 mono text-[11px] px-2.5 py-0.5 rounded bg-[#121211] text-white cursor-pointer hover:bg-[#1e40af] whitespace-nowrap"
          >
            <svg className="w-2.5 h-2.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <polygon points="4,3 13,8 4,13" />
            </svg>
            <span>{isPlaying ? `Streaming #${stage}/3` : 'Replay Streaming'}</span>
          </button>
        </div>
        <pre className="!m-0 !text-[10.5px] !p-3 whitespace-pre-wrap min-h-[168px]">
          {STAGE_CHUNKS[stage]}
          {stage < 3 ? ' ▍' : ''}
        </pre>
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-1.5 mono text-[10px]">
          {([1, 2, 3] as StreamStage[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSelectStage(s)}
              className={`py-1 rounded border cursor-pointer transition ${
                stage === s
                  ? 'border-[#1e40af] bg-blue-50 text-[#1e40af] font-bold'
                  : 'border-[#d6d3cb] bg-white text-[#57534e] hover:border-[#121211]'
              }`}
            >
              Chunk #{s}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between mono text-[10px] text-[#57534e] mb-1">
            <span>{STAGE_LABELS[stage]}</span>
            <span>{pct}% · 0 LLM Calls</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#dedad0] overflow-hidden">
            <div
              className="h-full bg-[#1e40af] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function WeatherTable({
  slice,
  unit,
  fmt,
}: {
  slice: ForecastRow[]
  unit: 'C' | 'F'
  fmt: (c: number) => string
}) {
  return (
    <div className="overflow-x-auto min-h-[156px]">
      <table className="!text-xs mb-2">
        <thead>
          <tr>
            <th>Day</th>
            <th>Tokyo</th>
            <th>San Francisco</th>
            <th className="!text-right">Hi Δ</th>
          </tr>
        </thead>
        <tbody>
          {slice.map((r) => (
            <tr key={r.day}>
              <td className="mono font-semibold !py-1.5 whitespace-nowrap">{r.day}</td>
              <td className="!py-1.5 whitespace-nowrap">
                <strong className="text-[#121211]">{fmt(r.tkHi)}</strong> / {fmt(r.tkLo)}{' '}
                <span className="text-[#57534e]">({r.tkCond})</span>
              </td>
              <td className="!py-1.5 whitespace-nowrap">
                <strong className="text-[#1e40af]">{fmt(r.sfHi)}</strong> / {fmt(r.sfLo)}{' '}
                <span className="text-[#57534e]">({r.sfCond})</span>
              </td>
              <td className="mono text-right text-[#047857] font-semibold !py-1.5 whitespace-nowrap">
                +{unit === 'C' ? r.tkHi - r.sfHi : Math.round(((r.tkHi - r.sfHi) * 9) / 5)}°{unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PackingChecklistPanel({
  stage,
  packing,
  checked,
  onToggle,
}: {
  stage: StreamStage
  packing: { id: string; label: string; hi: boolean }[]
  checked: Record<string, boolean>
  onToggle: (id: string) => void
}) {
  if (stage < 3) {
    return (
      <div
        className="md:col-span-8 min-h-[76px] rounded-lg border border-dashed border-[#1e40af]/60 bg-blue-50/40 p-2.5 flex flex-col justify-between"
        aria-busy="true"
        aria-label="Packing checklist streaming skeleton placeholder"
      >
        <div className="flex items-center justify-between mono text-[10px] text-[#1e40af] font-semibold mb-1.5">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1e40af] animate-pulse" />
            Streaming Skeleton · Pending &lt;Checklist /&gt;
          </span>
          <span className="text-[#57534e]">Height Locked (CLS=0)</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-5 rounded bg-blue-200/70 animate-pulse" />
          <div className="h-5 rounded bg-blue-100/90 animate-pulse" />
          <div className="h-5 rounded bg-blue-100/90 animate-pulse" />
          <div className="h-5 rounded bg-blue-200/70 animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <div className="md:col-span-8 min-h-[76px] flex flex-wrap content-center gap-1.5">
      {packing.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onToggle(item.id)}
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
  )
}

function CookieStandCard({ cookies, onSell }: { cookies: number; onSell: () => void }) {
  return (
    <div className="md:col-span-4 rounded-lg border border-[#121211] bg-[#f5f3ec] p-2.5 flex items-center justify-between gap-2 min-h-[76px]">
      <div>
        <div className="mono text-[10px] text-[#57534e]">Cookie Stand</div>
        <div className="mono text-base font-bold text-[#121211]">${cookies * 2}</div>
      </div>
      <button
        type="button"
        onClick={onSell}
        className="px-2.5 py-1.5 rounded bg-[#1e40af] text-white font-bold text-[11px] cursor-pointer hover:bg-blue-800 whitespace-nowrap"
      >
        Sell a cookie ({cookies})
      </button>
    </div>
  )
}

function SandboxHeader({
  avgDiff,
  days,
  unit,
  stage,
  preservedFrom,
  onUnitChange,
  onDaysChange,
}: {
  avgDiff: string
  days: number
  unit: 'C' | 'F'
  stage: StreamStage
  preservedFrom: StreamStage | null
  onUnitChange: (u: 'C' | 'F') => void
  onDaysChange: (d: number) => void
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#e5e2da]">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-sm text-[#121211]">Tokyo vs. San Francisco</span>
          {preservedFrom !== null && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-600/40 text-[#047857] mono text-[10px] font-bold">
              <svg className="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M4.5 6V4.5a2.5 2.5 0 015 0V6" stroke="currentColor" strokeWidth="1.3" />
                <rect x="3" y="6" width="8" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              State Preserved · Chunk #{preservedFrom} → #{stage}
            </span>
          )}
        </div>
        <div className="mono text-[11px] font-semibold text-[#1e40af]">
          Tokyo avg {avgDiff} warmer ({days}-day window)
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="inline-flex border border-[#121211] rounded overflow-hidden mono text-xs">
          {(['C', 'F'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => onUnitChange(u)}
              className={`px-2.5 py-0.5 cursor-pointer ${
                unit === u ? 'bg-[#121211] text-white font-bold' : 'bg-white text-[#121211]'
              }`}
            >
              °{u}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-1.5 mono text-xs font-semibold">
          <span className="w-5 text-right">{days}d</span>
          <input
            type="range"
            min={1}
            max={5}
            value={days}
            onChange={(e) => onDaysChange(Number(e.target.value))}
            className="w-20 accent-[#1e40af]"
            aria-label="Trip duration in days"
          />
        </label>
      </div>
    </div>
  )
}

function StageOneSkeleton() {
  return (
    <div className="min-h-[156px] rounded border border-dashed border-[#d6d3cb] bg-[#f5f3ec]/70 p-4 flex flex-col justify-center gap-2 mb-2">
      <div className="mono text-[10.5px] font-semibold text-[#1e40af]">
        Stage 1 · 标题与 KPI 先落位，正在流式接收 5 天天气表…
      </div>
      <div className="h-4 w-full rounded bg-stone-200 animate-pulse" />
      <div className="h-4 w-5/6 rounded bg-stone-200 animate-pulse" />
      <div className="h-4 w-4/6 rounded bg-stone-200 animate-pulse" />
    </div>
  )
}

function buildPackingList(slice: ForecastRow[], days: number) {
  const rain = slice.some((r) => r.tkCond.includes('Rain'))
  const breeze = slice.some((r) => r.sfCond.includes('Fog') || r.sfCond.includes('Breezy'))
  return [
    { id: 'tops', label: `透气上衣 × ${days}`, hi: false },
    { id: 'layer', label: breeze ? '防风薄外套（SF 海雾）' : '轻薄针织衫', hi: breeze },
    { id: 'rain', label: rain ? '折叠伞（东京周三小雨）' : '太阳镜（前 2 天无雨）', hi: rain },
    { id: 'shoes', label: days >= 4 ? '步行鞋 + 备用袜 × 4' : '轻量运动鞋', hi: false },
  ]
}

export function IntelligentUiSandbox() {
  const [unit, setUnit] = useState<'C' | 'F'>('C')
  const [days, setDays] = useState(5)
  const [cookies, setCookies] = useState(10)
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [stage, setStage] = useState<StreamStage>(3)
  const [isPlaying, setIsPlaying] = useState(false)
  const [preservedFrom, setPreservedFrom] = useState<StreamStage | null>(null)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  const handleReplay = () => {
    clearTimers()
    setPreservedFrom(null)
    setStage(1)
    setIsPlaying(true)
    timersRef.current = [
      window.setTimeout(() => setStage(2), 1800),
      window.setTimeout(() => { setStage(3); setIsPlaying(false) }, 4600),
    ]
  }
  const selectStage = (s: StreamStage) => { clearTimers(); setIsPlaying(false); setStage(s) }
  const recordEdit = () => { if (stage < 3 && preservedFrom === null) setPreservedFrom(stage) }
  const fmt = (c: number) => (unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)
  const slice = useMemo(() => FORECAST.slice(0, days), [days])
  const avgDiff = useMemo(() => {
    const d = slice.reduce((s, r) => s + (r.tkHi - r.sfHi), 0) / slice.length
    return unit === 'C' ? `+${d.toFixed(1)}°C` : `+${((d * 9) / 5).toFixed(1)}°F`
  }, [slice, unit])
  const packing = useMemo(() => buildPackingList(slice, days), [slice, days])

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-2 tabular">
      <StreamSourcePanel stage={stage} onReplay={handleReplay} onSelectStage={selectStage} isPlaying={isPlaying} />
      <div className="md:col-span-7 rounded-lg border border-[#121211] bg-white p-4">
        <SandboxHeader
          avgDiff={avgDiff}
          days={days}
          unit={unit}
          stage={stage}
          preservedFrom={preservedFrom}
          onUnitChange={(u) => { recordEdit(); setUnit(u) }}
          onDaysChange={(d) => { recordEdit(); setDays(d) }}
        />
        {stage === 1 ? <StageOneSkeleton /> : <WeatherTable slice={slice} unit={unit} fmt={fmt} />}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
          <PackingChecklistPanel
            stage={stage}
            packing={packing}
            checked={checked}
            onToggle={(id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }))}
          />
          <CookieStandCard cookies={cookies} onSell={() => setCookies((c) => c + 1)} />
        </div>
      </div>
    </div>
  )
}
