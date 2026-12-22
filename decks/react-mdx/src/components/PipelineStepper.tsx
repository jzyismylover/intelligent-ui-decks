import React, { useState } from 'react'

const stages = [
  {
    id: '01',
    title: '模型推理输出',
    sub: 'MDX / JSX + JS',
    desc: '模型同时决定回答内容与展示界面，输出 Markdown 文本、受限设计系统原语和轻量 React 风格状态代码。',
    note: '训练重点从“写 CSS 像素”转向“判断何时出 UI”（Judgment）',
  },
  {
    id: '02',
    title: '服务端流式编译器',
    sub: 'Streaming AST / IR',
    desc: '边接收 token 边解析增量 AST/IR，校验结构安全性并编译为可执行 JS 程序 + 结构化 JSON 数据。',
    note: '早期压测 CPU >+100%，用 Codex 剖析并优化至低个位数百分比',
  },
  {
    id: '03',
    title: '客户端沙箱运行时',
    sub: 'Isolated Sandbox',
    desc: '隔离执行模型生成的逻辑，维护本地 useState 状态与事件回调，所有微交互零 LLM 往返延迟。',
    note: '通过自动化红队演练抵御 Prompt Injection 与数据外泄',
  },
  {
    id: '04',
    title: '平台原生渲染器',
    sub: 'Web / iOS / Android',
    desc: '把受限原语映射为各自平台原生组件，保持统一设计系统质感，规避移动端 WebView 卡顿与割裂。',
    note: '回答尚未生成完毕时，已渲染控件即可点击与拖动',
  },
]

export function PipelineStepper() {
  const [active, setActive] = useState(0)
  return (
    <div className="mt-3">
      <div className="grid grid-cols-4 gap-3">
        {stages.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setActive(idx)}
            className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
              active === idx
                ? 'border-[#1d4ed8] bg-blue-50/70 shadow-sm'
                : 'border-[#d6d3cb] bg-[#f7f6f2] hover:border-[#141413]'
            }`}
          >
            <div className="mono text-[10.5px] font-bold text-[#1d4ed8] mb-1">STAGE {s.id}</div>
            <div className="font-bold text-sm text-[#141413]">{s.title}</div>
            <div className="mono text-[10.5px] text-[#5f5e59] mt-0.5">{s.sub}</div>
          </button>
        ))}
      </div>
      <div className="mt-4 p-5 rounded-xl border border-[#141413] bg-[#fffdf9] flex items-start justify-between gap-6">
        <div>
          <div className="mono text-[11px] font-bold text-[#dc2626] uppercase mb-1">
            {stages[active].id} · {stages[active].sub}
          </div>
          <p className="text-base font-medium text-[#141413] m-0 mb-1.5">{stages[active].desc}</p>
          <p className="text-xs text-[#5f5e59] m-0">工程注记：{stages[active].note}</p>
        </div>
        <span className="mono text-[11px] text-[#78716c] shrink-0">点击卡片切换</span>
      </div>
    </div>
  )
}
