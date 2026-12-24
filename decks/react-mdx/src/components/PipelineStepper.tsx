import React, { useState } from 'react'

const stages = [
  {
    id: '01',
    title: '模型推理输出',
    sub: 'MDX / JSX + JS',
    metric: 'Token Stream',
    desc: '模型同时决定回答内容与展示界面，输出 Markdown 文本、受限设计系统原语和轻量状态逻辑。',
    note: '后训练重点从“写 CSS 像素”转向“判断何时出 UI”（Model Judgment）',
  },
  {
    id: '02',
    title: '服务端流式编译器',
    sub: 'Streaming AST / IR',
    metric: 'Low CPU %',
    desc: '边接收 token 边解析增量 AST/IR，白名单校验原语安全并编译为可执行 JS 程序 + 结构化 JSON。',
    note: '早期压测服务端 CPU >+100%，用 Codex 剖析热路径优化至低个位数百分比',
  },
  {
    id: '03',
    title: '客户端沙箱运行时',
    sub: 'Isolated Sandbox',
    metric: '0 LLM Calls',
    desc: '隔离执行模型生成的状态代码，处理 useState 与事件回调，所有微交互零 LLM 往返延迟。',
    note: '剥离网络与宿主凭据权限，通过持续自动化红队防御 Prompt Injection 与外泄',
  },
  {
    id: '04',
    title: '平台原生渲染器',
    sub: 'Web · iOS · Android',
    metric: 'Zero WebView',
    desc: '将抽象原语直接映射为各平台原生组件，保持一致设计质感，彻底告别移动端 WebView 割裂。',
    note: '回答尚未生成结束时，前半段已编译控件即可实时点击与拖动',
  },
]

export function PipelineStepper() {
  const [active, setActive] = useState(0)
  return (
    <div className="mt-2 tabular">
      <svg viewBox="0 0 920 32" className="w-full h-8 mb-1 select-none" aria-hidden="true">
        <line x1="115" y1="16" x2="805" y2="16" stroke="#d6d3cb" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="115" y1="16" x2={115 + active * 230} y2="16" stroke="#1e40af" strokeWidth="2.2" />
        {stages.map((s, idx) => (
          <circle
            key={s.id}
            cx={115 + idx * 230}
            cy="16"
            r={active === idx ? 6.5 : 4.2}
            fill={idx <= active ? '#1e40af' : '#fffdf9'}
            stroke="#121211"
            strokeWidth="1.4"
          />
        ))}
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {stages.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(idx)}
            className={`text-left p-3.5 rounded-lg border transition cursor-pointer ${
              active === idx
                ? 'border-[#1e40af] bg-blue-50/80 ring-1 ring-[#1e40af]'
                : 'border-[#d6d3cb] bg-[#f5f3ec] hover:border-[#121211]'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="mono text-[10.5px] font-bold text-[#1e40af]">STAGE {s.id}</span>
              <span className="mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#d6d3cb] text-[#57534e]">
                {s.metric}
              </span>
            </div>
            <div className="font-bold text-sm text-[#121211]">{s.title}</div>
            <div className="mono text-[10.5px] text-[#57534e] mt-0.5">{s.sub}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 p-5 rounded-lg border border-[#121211] bg-[#f5f3ec] flex items-start justify-between gap-6">
        <div>
          <div className="mono text-[11px] font-bold text-[#1e40af] uppercase mb-1">
            STAGE {stages[active].id} · {stages[active].sub} · {stages[active].metric}
          </div>
          <p className="text-base font-bold text-[#121211] m-0 mb-1.5">{stages[active].desc}</p>
          <p className="text-xs text-[#44403c] m-0">工程注记：{stages[active].note}</p>
        </div>
        <span className="mono text-[11px] text-[#57534e] shrink-0 text-right">
          点击阶段卡片<br />检视架构契约
        </span>
      </div>
    </div>
  )
}
