import React, { useState } from 'react'

interface ModuleSpec {
  id: string
  step: string
  title: string
  sub: string
  metric: string
  downlink: string
  uplink: string
  engineering: string
}

const modules: ModuleSpec[] = [
  {
    id: 'compiler',
    step: '第一关',
    title: '服务端流式编译器',
    sub: 'Streaming AST Compiler',
    metric: 'Low CPU %',
    downlink: '接住 LLM 吐出的 Token → 容错闭合半截 JSX → 白名单拦截 → 拆出 UI Tree JSON + JS，并提前预取异步图片和数据。',
    uplink: '不参与本地点击：用户切单位或拖滑块时，请求不会再跑回服务端编译器或模型。',
    engineering: '早期全量压测 CPU 飙高 >+100%，并发派 Codex Agent 剖析热点后压回低个位数百分比。',
  },
  {
    id: 'sandbox',
    step: '第二关',
    title: '客户端沙箱运行时',
    sub: 'Isolated Sandbox Runtime',
    metric: '0 LLM RTT',
    downlink: '在隔离沙箱里加载受限 JS，轻量 Reconciler 建好稳定组件/Hook 身份和本地状态槽。',
    uplink: '用户点完按钮 → 沙箱执行本地 setState → 算出最小变更补丁发给外层，全程 0 次模型往返。',
    engineering: '拿不到 DOM / Cookie / 任意外网，加上自动红队持续模拟提示注入、逃逸与数据外泄。',
  },
  {
    id: 'renderer',
    step: '第三关',
    title: '平台原生渲染器',
    sub: 'React / SwiftUI / Compose',
    metric: 'Zero WebView',
    downlink: '把 JSON 结构树映射成 Web / iOS / Android 原生组件；强数据依赖组件先挂锁高骨架占位。',
    uplink: '接到差量补丁只刷脏节点，把原生点击、拖动和无障碍事件传回沙箱处理。',
    engineering: '手机端坚决不用 WebView；设计系统统一管暗黑模式和字号，规则支持 OTA 热更新。',
  },
]

function DirectionFlowBar({ flow }: { flow: 'downlink' | 'uplink' }) {
  const isDown = flow === 'downlink'
  return (
    <div
      className={`rounded-lg border px-4 py-2.5 mono text-[11px] flex flex-wrap items-center justify-between gap-2 mb-3.5 ${
        isDown
          ? 'border-[#1e40af] bg-blue-50/70 text-[#1e3a8a]'
          : 'border-[#047857] bg-emerald-50/70 text-[#065f46]'
      }`}
    >
      <span className="font-bold uppercase">
        {isDown ? '下行 · 边吐字边出界面' : '上行 · 本地点击 0 次模型往返'}
      </span>
      <span className="font-medium">
        {isDown
          ? 'LLM 吐出 Token → ① 流式编译器 → ② 客户端沙箱 → ③ 平台原生渲染器'
          : '用户点击 / 拖动 → ② 沙箱执行 setState → ③ 局部刷新原生画面（0 次 LLM 往返）'}
      </span>
    </div>
  )
}

function ModuleTrackSvg({ active, flow }: { active: number; flow: 'downlink' | 'uplink' }) {
  const accent = flow === 'downlink' ? '#1e40af' : '#047857'
  const xs = [150, 460, 770]
  return (
    <svg viewBox="0 0 920 38" className="w-full h-9 mb-1 select-none" aria-hidden="true">
      <line x1="60" y1="19" x2="860" y2="19" stroke="#d6d3cb" strokeWidth="1.6" strokeDasharray="4 4" />
      {flow === 'downlink' ? (
        <line x1="60" y1="19" x2={xs[active]} y2="19" stroke={accent} strokeWidth="2.6" />
      ) : (
        <line x1={xs[2]} y1="19" x2={xs[1]} y2="19" stroke={accent} strokeWidth="2.6" />
      )}
      {xs.map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy="19"
          r={active === idx ? 7 : 4.5}
          fill={flow === 'uplink' && idx === 0 ? '#f5f3ec' : active === idx ? accent : '#fffdf9'}
          stroke={flow === 'uplink' && idx === 0 ? '#a8a29e' : '#121211'}
          strokeWidth="1.4"
        />
      ))}
    </svg>
  )
}

function ModuleDetailPanel({ spec, flow }: { spec: ModuleSpec; flow: 'downlink' | 'uplink' }) {
  return (
    <div className="mt-4 p-5 rounded-lg border border-[#121211] bg-[#f5f3ec] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-9">
        <div className="mono text-[11px] font-bold text-[#1e40af] uppercase mb-1">
          {spec.step} · {spec.sub} · {flow === 'downlink' ? 'DOWNLINK' : 'UPLINK'}
        </div>
        <p className="text-[15px] font-bold text-[#121211] leading-snug m-0 mb-1.5">
          {flow === 'downlink' ? spec.downlink : spec.uplink}
        </p>
        <p className="text-xs text-[#44403c] m-0">工程注记：{spec.engineering}</p>
      </div>
      <div className="md:col-span-3 md:text-right mono text-[11px] text-[#57534e]">
        <div className="font-bold text-[#047857] mb-0.5">0 次 LLM 往返</div>
        <div>决定长什么样交给模型</div>
        <div>点按滑块全部本地搞定</div>
      </div>
    </div>
  )
}

export function PipelineStepper() {
  const [active, setActive] = useState(0)
  const [flow, setFlow] = useState<'downlink' | 'uplink'>('downlink')
  const spec = modules[active]

  return (
    <div className="mt-2 tabular">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="inline-flex border border-[#121211] rounded overflow-hidden mono text-[11px]">
          <button
            type="button"
            onClick={() => setFlow('downlink')}
            className={`px-3 py-1 cursor-pointer transition ${
              flow === 'downlink' ? 'bg-[#1e40af] text-white font-bold' : 'bg-white text-[#121211]'
            }`}
          >
            下行 · 边吐字边出界面
          </button>
          <button
            type="button"
            onClick={() => {
              setFlow('uplink')
              if (active === 0) setActive(1)
            }}
            className={`px-3 py-1 cursor-pointer transition ${
              flow === 'uplink' ? 'bg-[#047857] text-white font-bold' : 'bg-white text-[#121211]'
            }`}
          >
            上行 · 本地交互 (0 次往返)
          </button>
        </div>
        <span className="mono text-[11px] text-[#57534e]">
          切换两条链路，或点开三关看各自职责
        </span>
      </div>

      <DirectionFlowBar flow={flow} />
      <ModuleTrackSvg active={active} flow={flow} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {modules.map((m, idx) => {
          const dimmed = flow === 'uplink' && idx === 0
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(idx)}
              className={`text-left p-4 rounded-lg border transition cursor-pointer ${
                active === idx
                  ? flow === 'downlink'
                    ? 'border-[#1e40af] bg-blue-50/80 ring-1 ring-[#1e40af]'
                    : 'border-[#047857] bg-emerald-50/80 ring-1 ring-[#047857]'
                  : dimmed
                    ? 'border-dashed border-[#d6d3cb] bg-[#f5f3ec]/60 opacity-65 hover:opacity-100'
                    : 'border-[#d6d3cb] bg-[#f5f3ec] hover:border-[#121211]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="mono text-[10.5px] font-bold text-[#1e40af]">{m.step}</span>
                <span className="mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#d6d3cb] text-[#44403c]">
                  {dimmed ? 'Bypassed' : m.metric}
                </span>
              </div>
              <div className="font-extrabold text-[15px] text-[#121211]">{m.title}</div>
              <div className="mono text-[10.5px] text-[#57534e] mt-0.5">{m.sub}</div>
            </button>
          )
        })}
      </div>

      <ModuleDetailPanel spec={spec} flow={flow} />
    </div>
  )
}
