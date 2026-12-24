import React, { useState } from 'react'
import { SwissStatusBadge } from './SwissDiagrams'

const ROWS = [
  { day: 'Mon', tk: 18, sf: 15, chunk: 1 },
  { day: 'Tue', tk: 20, sf: 14, chunk: 1 },
  { day: 'Wed', tk: 17, sf: 16, chunk: 1 },
  { day: 'Thu', tk: 19, sf: 17, chunk: 2 },
  { day: 'Fri', tk: 21, sf: 16, chunk: 2 },
]

function fmtTemp(c: number, unit: 'C' | 'F') {
  return unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`
}

function ContrastCard({ mode, unit, days, chunk, flash }: {
  mode: 'naive' | 'openai'
  unit: 'C' | 'F'
  days: number
  chunk: number
  flash: boolean
}) {
  const isNaive = mode === 'naive'
  const visibleRows = ROWS.filter((r) => r.chunk <= chunk).slice(0, days)
  const wasReset = isNaive && flash && chunk > 1
  return (
    <div
      className={`rounded-lg border p-4 bg-white transition ${
        isNaive ? 'border-red-300' : 'border-[#1e40af]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#e5e2da]">
        <div>
          <span className={`mono text-[10.5px] font-bold block ${isNaive ? 'text-[#dc2626]' : 'text-[#1e40af]'}`}>
            {isNaive ? '朴素重建 · 整树拆了重挂' : 'OpenAI 做法 · 稳定 ID 合并'}
          </span>
          <span className="mono text-[10px] text-[#57534e]">
            {isNaive ? 'onChunk -> unmount & remount' : 'Stable Component / Hook Identity'}
          </span>
        </div>
        {wasReset ? (
          <SwissStatusBadge state="no" label="状态丢失！被 useState('C') 重置" />
        ) : !isNaive && chunk > 1 ? (
          <SwissStatusBadge state="ok" label="状态保留 · 仅合入新节点" />
        ) : (
          <span className="mono text-[10px] px-2 py-0.5 rounded bg-[#f5f3ec] border border-[#d6d3cb] text-[#57534e]">
            Chunk #{chunk} · {days}d · °{unit}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs mb-2 mono">
        <span>当前显示单位：<strong className={wasReset ? 'text-[#dc2626]' : 'text-[#121211]'}>°{unit}</strong></span>
        <span>天数槽位：<strong>{days}d</strong></span>
      </div>

      <div className="overflow-x-auto">
        <table className="!text-xs">
          <thead>
            <tr>
              <th>Day</th>
              <th>Tokyo</th>
              <th>SF</th>
              <th className="!text-right">来源</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((r) => (
              <tr key={r.day} className={r.chunk > 1 ? (isNaive ? 'bg-red-50/60' : 'bg-emerald-50/70') : ''}>
                <td className="mono font-semibold !py-1.5">{r.day}</td>
                <td className="mono !py-1.5">{fmtTemp(r.tk, unit)}</td>
                <td className="mono !py-1.5">{fmtTemp(r.sf, unit)}</td>
                <td className="mono text-right !py-1.5 text-[10.5px]">
                  {r.chunk > 1 ? (
                    <span className={isNaive ? 'text-[#dc2626] font-bold' : 'text-[#047857] font-bold'}>
                      +{r.day} 新到达
                    </span>
                  ) : (
                    <span className="text-[#57534e]">Chunk #1</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function StateDemoToolbar({ safeUnit, days, onUnit, onDays, onChunk, onReset }: {
  safeUnit: 'C' | 'F'
  days: number
  onUnit: (u: 'C' | 'F') => void
  onDays: (d: number) => void
  onChunk: () => void
  onReset: () => void
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-lg border border-[#121211] bg-[#f5f3ec]">
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex border border-[#121211] rounded overflow-hidden mono text-xs">
          {(['C', 'F'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => onUnit(u)}
              className={`px-2.5 py-1 cursor-pointer ${
                safeUnit === u ? 'bg-[#121211] text-white font-bold' : 'bg-white text-[#121211]'
              }`}
            >
              °{u}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-1.5 mono text-xs font-semibold">
          <span>{days} 天</span>
          <input
            type="range"
            min={1}
            max={5}
            value={days}
            onChange={(e) => onDays(Number(e.target.value))}
            className="w-24 accent-[#1e40af]"
            aria-label="选择行程天数"
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2 mono text-xs">
        <button
          type="button"
          onClick={onChunk}
          className="px-3 py-1 rounded bg-[#1e40af] text-white font-bold cursor-pointer hover:bg-blue-800 whitespace-nowrap"
        >
          模拟新 Chunk 到达（触发重编译）
        </button>
        <button
          type="button"
          onClick={onReset}
          className="px-2.5 py-1 rounded border border-[#121211] bg-white text-[#121211] cursor-pointer hover:bg-stone-100 whitespace-nowrap"
        >
          重置
        </button>
      </div>
    </div>
  )
}

export function StreamingStateDemo() {
  const [chunk, setChunk] = useState(1)
  const [naiveUnit, setNaiveUnit] = useState<'C' | 'F'>('F')
  const [safeUnit, setSafeUnit] = useState<'C' | 'F'>('F')
  const [days, setDays] = useState(5)
  const [naiveDays, setNaiveDays] = useState(5)
  const [flash, setFlash] = useState(false)

  const setUnitBoth = (u: 'C' | 'F') => {
    setNaiveUnit(u)
    setSafeUnit(u)
    setFlash(false)
  }

  const setDaysBoth = (d: number) => {
    setDays(d)
    setNaiveDays(d)
    setFlash(false)
  }

  const arriveNewChunk = () => {
    setChunk(2)
    setNaiveUnit('C')
    setNaiveDays(5)
    setFlash(true)
  }

  const reset = () => {
    setChunk(1)
    setNaiveUnit('F')
    setSafeUnit('F')
    setDays(3)
    setNaiveDays(3)
    setFlash(false)
  }

  return (
    <div className="space-y-3 tabular">
      <StateDemoToolbar
        safeUnit={safeUnit}
        days={days}
        onUnit={setUnitBoth}
        onDays={setDaysBoth}
        onChunk={arriveNewChunk}
        onReset={reset}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ContrastCard mode="naive" unit={naiveUnit} days={naiveDays} chunk={chunk} flash={flash} />
        <ContrastCard mode="openai" unit={safeUnit} days={days} chunk={chunk} flash={flash} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="px-3 py-2 rounded border border-[#d6d3cb] bg-[#f5f3ec]"><strong>1. 身份别乱变：</strong>稳定 Component / Hook ID 锁定每个状态槽位置。</div>
        <div className="px-3 py-2 rounded border border-[#d6d3cb] bg-[#f5f3ec]"><strong>2. 按 Key 合并：</strong>新 chunk 进来只初始化新长出的节点，不推倒重来。</div>
        <div className="px-3 py-2 rounded border border-[#d6d3cb] bg-[#f5f3ec]"><strong>3. 操作不打架：</strong>用户刚点的 °F 和天数滑块稳稳留在原地。</div>
      </div>
    </div>
  )
}
