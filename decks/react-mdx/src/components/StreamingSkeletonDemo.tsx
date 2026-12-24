import React, { useEffect, useRef, useState } from 'react'
import { SwissStatusBadge } from './SwissDiagrams'

type StepId = 1 | 2 | 3 | 4

const STEPS: { id: StepId; pct: string; label: string; code: string; desc: string }[] = [
  {
    id: 1,
    pct: '25%',
    label: '文本先到',
    code: `## Tokyo vs. SF · 5-day forecast\nTokyo avg +3.4°C warmer.\n<Checklist items={[{`,
    desc: '标题与结论先落位，半截 <Checklist 标签还没吐完，直接渲染会报错白屏。',
  },
  {
    id: 2,
    pct: '55%',
    label: '骨架锁高占位',
    code: `<Checklist\n  status="pending_ast"\n  reserveHeight={132}\n/> // Waiting for items...`,
    desc: '强数据依赖组件输出类型匹配的 Skeleton 并锁死 132px 高度，下面按钮纹丝不动（CLS 0）。',
  },
  {
    id: 3,
    pct: '100%',
    label: '闭合平滑替换',
    code: `<Checklist items={[\n  "透气上衣 × 5",\n  "折叠伞（周三小雨）",\n  "防风薄外套（SF 海雾）"\n]} />`,
    desc: '标签与数据齐全后原地替换骨架，高度仍为 132px，没有布局跳动。',
  },
  {
    id: 4,
    pct: 'ERR',
    label: '异常兜底',
    code: `<RawScript>alert(1)</RawScript>\n// Blocked by whitelist &\n// caught by local Error Boundary`,
    desc: '万一某个节点写坏或不在白名单内，局部 Error Boundary 把它退回纯文本，不崩整条回答。',
  },
]

function BubblePreview({ step }: { step: StepId }) {
  return (
    <div className="rounded-lg border border-[#121211] bg-white p-4 flex flex-col justify-between gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e2da] pb-2">
        <span className="font-bold text-sm text-[#121211]">ChatGPT 气泡实时预览</span>
        <span className="mono text-[10.5px] font-bold text-[#1e40af]">
          {step === 2 || step === 3 ? 'LOCKED 132px · CLS 0' : step === 4 ? 'SAFE FALLBACK' : 'STREAMING 25%'}
        </span>
      </div>

      <div className="text-xs text-[#292524] leading-relaxed">
        <strong>Tokyo vs. San Francisco：</strong>东京 5 天平均高出 <strong>+3.4°C</strong>，周三有小雨。
      </div>

      <div className="min-h-[132px] h-[132px] rounded-lg overflow-hidden">
        {step === 1 && (
          <div className="h-full border border-dashed border-[#d6d3cb] bg-[#f5f3ec] rounded-lg p-3 flex flex-col justify-center gap-1.5">
            <span className="mono text-[10.5px] font-bold text-[#57534e]">等待 &lt;Checklist /&gt; 属性解析中…</span>
            <span className="text-[11px] text-[#78716c]">编译器已自动拦截半截 JSX，暂不渲染空节点。</span>
          </div>
        )}
        {step === 2 && (
          <div
            className="h-full border border-dashed border-[#1e40af]/60 bg-blue-50/45 rounded-lg p-3 flex flex-col justify-between"
            aria-busy="true"
          >
            <div className="flex items-center justify-between mono text-[10px] text-[#1e40af] font-bold">
              <span>Skeleton 占位 · 132px 锁高</span>
              <span>CLS = 0</span>
            </div>
            <div className="space-y-2">
              <div className="h-5 rounded bg-blue-200/75 animate-pulse" />
              <div className="h-5 w-11/12 rounded bg-blue-100 animate-pulse" />
              <div className="h-5 w-4/5 rounded bg-blue-200/75 animate-pulse" />
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="h-full border border-[#047857]/50 bg-emerald-50/40 rounded-lg p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="mono text-[10px] font-bold text-[#047857]">行李清单已原地替换</span>
              <SwissStatusBadge state="ok" label="0px 抖动" />
            </div>
            <ul className="m-0 p-0 list-none space-y-1.5 text-xs text-[#121211]">
              <li className="px-2 py-1 rounded bg-white border border-[#d6d3cb]">透气上衣 × 5（东京更暖）</li>
              <li className="px-2 py-1 rounded bg-white border border-[#1e40af]/50">折叠伞（东京周三小雨）</li>
              <li className="px-2 py-1 rounded bg-white border border-[#d6d3cb]">防风薄外套（旧金山海雾）</li>
            </ul>
          </div>
        )}
        {step === 4 && (
          <div className="h-full border border-red-300 bg-red-50/45 rounded-lg p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="mono text-[10px] font-bold text-[#dc2626]">Error Boundary 局部降级</span>
              <SwissStatusBadge state="warn" label="退回纯文本" />
            </div>
            <p className="text-xs text-[#7f1d1d] m-0 leading-relaxed">
              该节点含非法标签 <code>&lt;RawScript&gt;</code>，已安全降级为普通文字展示。
            </p>
            <div className="mono text-[10px] text-[#047857] font-semibold">
              外层标题、对比结论与操作按钮全部正常可用
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-3 py-2 rounded border border-[#121211] bg-[#f5f3ec] text-xs">
        <span className="font-semibold text-[#121211]">下方锚点按钮（观察位置是否跳动）</span>
        <span className="mono text-[10px] px-2 py-0.5 rounded bg-[#121211] text-white">Copy Answer</span>
      </div>
    </div>
  )
}

export function StreamingSkeletonDemo() {
  const [step, setStep] = useState<StepId>(2)
  const [playing, setPlaying] = useState(false)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  const autoPlay = () => {
    clearTimers()
    setPlaying(true)
    setStep(1)
    timersRef.current = [
      window.setTimeout(() => setStep(2), 1400),
      window.setTimeout(() => setStep(3), 3000),
      window.setTimeout(() => { setStep(4); setPlaying(false) }, 4800),
    ]
  }

  const pickStep = (id: StepId) => {
    clearTimers()
    setPlaying(false)
    setStep(id)
  }

  const active = STEPS[step - 1]
  return (
    <div className="space-y-3 tabular">
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg border border-[#121211] bg-[#f5f3ec]">
        <div className="flex flex-wrap gap-1.5 mono text-[11px]">
          {STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => pickStep(s.id)}
              className={`px-2.5 py-1 rounded border cursor-pointer transition whitespace-nowrap ${
                step === s.id
                  ? s.id === 4
                    ? 'bg-[#dc2626] text-white border-[#dc2626] font-bold'
                    : 'bg-[#1e40af] text-white border-[#1e40af] font-bold'
                  : 'bg-white border-[#d6d3cb] text-[#121211] hover:border-[#121211]'
              }`}
            >
              {s.pct} · {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={autoPlay}
          className="px-3 py-1 rounded bg-[#121211] text-white mono text-[11px] font-bold cursor-pointer hover:bg-[#1e40af] whitespace-nowrap"
        >
          {playing ? '播放中…' : 'Auto-Play 4 步'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-5 min-w-0 rounded-lg border border-[#d6d3cb] bg-[#f5f3ec] p-3.5 flex flex-col justify-between">
          <div>
            <div className="mono text-[10.5px] font-bold text-[#1e40af] mb-2">
              当前流式切片 · {active.pct} ({active.label})
            </div>
            <pre className="!m-0 !p-3 !text-[10.5px] min-h-[146px]">{active.code}</pre>
          </div>
          <p className="text-xs text-[#292524] leading-relaxed m-0 mt-3">{active.desc}</p>
        </div>
        <div className="md:col-span-7 min-w-0">
          <BubblePreview step={step} />
        </div>
      </div>
    </div>
  )
}
