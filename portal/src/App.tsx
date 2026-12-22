import React from 'react'
import results from '../../experiments/codex-intelligent-ui/results.json'

interface DeckCard {
  slug: string
  name: string
  stack: string
  style: string
  accent: string
  badge: string
  href: string
  extraHref?: { label: string; href: string }
  authoring: string
  interactivity: string
  exports: string
  pros: string[]
  cons: string
  bestFor: string
}

const decks: DeckCard[] = [
  {
    slug: 'slidev',
    name: 'Slidev 满血版',
    stack: 'Vue 3 · UnoCSS · Shiki Magic Move',
    style: 'Obsidian Technical Editorial（暗黑工程风）',
    accent: 'from-cyan-500/20 to-sky-500/5 border-cyan-400/35',
    badge: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/30',
    href: '/slidev/',
    authoring: 'Markdown + 内嵌 Vue 组件',
    interactivity: '✅ 实时 Playground + 阶段切换 + Shiki Magic Move',
    exports: 'Web SPA / PDF',
    pros: ['生态最成熟，开箱支持代码形变动画（Magic Move）', '演讲者模式、画笔标注与快捷键齐全'],
    cons: '绑死 Vue 生态，默认皮肤偏素需自定义 CSS',
    bestFor: '面向开发者的重代码技术分享与现场互动 Demo',
  },
  {
    slug: 'animotion',
    name: 'Animotion 架构版',
    stack: 'Svelte 5 Runes · Reveal.js 6 · Tailwind v4',
    style: 'Kinetic Dark Stage（动效舞台风）',
    accent: 'from-violet-500/20 to-fuchsia-500/5 border-violet-400/35',
    badge: 'text-violet-300 bg-violet-400/10 border-violet-400/30',
    href: '/animotion/',
    authoring: 'Svelte 组件 + <Presentation>/<Slide>',
    interactivity: '✅ Svelte 5 Runes 交互 Demo + auto-animate 形变',
    exports: 'Web SPA',
    pros: ['Reveal.js 空间形变 + Svelte 5 极简响应式体验丝滑', '未依赖过期 alpha @animotion/core，零冗余包'],
    cons: '相比纯 Markdown，编写与调整布局略偏组件化',
    bestFor: '看重 Keynote 级转场质感与现代前端手感',
  },
  {
    slug: 'react-mdx',
    name: 'React 19 + MDX 版',
    stack: 'React 19 · @mdx-js/rollup · Tailwind v4',
    style: 'Modern Swiss Light（暖白工程工作室）',
    accent: 'from-blue-500/15 to-amber-500/5 border-blue-400/35',
    badge: 'text-blue-200 bg-blue-500/15 border-blue-400/35',
    href: '/react-mdx/',
    authoring: 'MDX（与 Intelligent UI 语法哲学同构）',
    interactivity: '✅ React 实时沙箱 + G 总览网格 + S 备注抽屉',
    exports: 'Web SPA',
    pros: ['直接复用团队 React/shadcn/ui/ECharts 生态', '零黑盒，播放器仅 ~130 行代码完全可控'],
    cons: '演讲者双屏同步与 PDF 导出需按需自扩',
    bestFor: 'React 技术栈团队、想把真实业务组件搬进 PPT',
  },
  {
    slug: 'marp',
    name: 'Marp 杂志版',
    stack: 'Marp CLI · 纯 Markdown · 自定义 CSS',
    style: 'Warm Editorial Magazine（暖色编辑杂志）',
    accent: 'from-amber-500/20 to-orange-500/5 border-amber-400/35',
    badge: 'text-amber-200 bg-amber-500/15 border-amber-400/35',
    href: '/marp/',
    extraHref: { label: '下载 PPTX', href: '/marp/intelligent-ui.pptx' },
    authoring: '纯 Markdown + editorial.css 主题',
    interactivity: '静态多状态对照快照（无前端运行时）',
    exports: 'Web HTML + 原生可编辑 .pptx',
    pros: ['唯一原生导出 .pptx，方便交给非技术人员编辑', '维护成本最低，纯文本 Git diff 极干净'],
    cons: '不支持在幻灯片内直接运行滑块或状态逻辑',
    bestFor: '需要归档 PDF/PPTX 汇报、追求极简维护成本',
  },
]

const formatEntries = Object.entries(results.formats) as Array<
  [
    string,
    {
      label: string
      rawPath: string
      metrics: { chars: number; bytes: number; lines: number; approxTokens: number }
      qualitative: {
        supportsLocalInteractivity: boolean
        supportsBespokeComparison: boolean
        mobileNativeFit: string
        streamingReady: boolean
      }
    },
  ]
>

const maxChars = Math.max(...formatEntries.map(([, f]) => f.metrics.chars))

export default function App() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 text-slate-100">
      {/* Header */}
      <header className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center gap-2.5 mono text-[11px]">
          <span className="px-2.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300">
            OPENAI · HOW WE BUILT INTELLIGENT UI
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300">
            CODEX BENCHMARK · {results.meta.jobId}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300">
            13 SLIDES · 同源内容 · 4 套风格
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
          Intelligent UI 技术分享 · 四框架候选 PPT 对比门户
        </h1>
        <p className="text-slate-300 max-w-4xl leading-relaxed text-base">
          围绕 OpenAI 文章核心三问（<strong>它是什么</strong> / <strong>如何从模型输出变成可交互界面</strong> / <strong>相对 Markdown、HTML、预置卡片好在哪里</strong>），使用同一份 13 页大纲与同一份本地 <code className="text-cyan-300">Codex CLI</code> 四态实测数据，分别用 4 种主流类 Slidev 技术构建。点击下方任意卡片即可进入演示并横向挑选。
        </p>
      </header>

      {/* 4 Framework Cards */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">一、四套候选 PPT 方案（一键预览）</h2>
          <span className="mono text-xs text-slate-400">独立构建 · 共享 13 页大纲与演讲者备注</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {decks.map((d) => (
            <div
              key={d.slug}
              className={`rounded-2xl border bg-gradient-to-br p-6 flex flex-col justify-between transition hover:translate-y-[-2px] ${d.accent}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${d.badge}`}>
                    {d.style}
                  </span>
                  <span className="mono text-[11px] text-slate-400">{d.exports}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{d.name}</h3>
                <div className="mono text-xs text-slate-300 mb-4">{d.stack}</div>

                <dl className="grid grid-cols-2 gap-2.5 text-xs mb-4 bg-black/25 rounded-xl p-3 border border-white/10">
                  <div>
                    <dt className="text-slate-400 mb-0.5">编写范式</dt>
                    <dd className="text-slate-100 font-medium">{d.authoring}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 mb-0.5">交互演示</dt>
                    <dd className="text-slate-100 font-medium">{d.interactivity}</dd>
                  </div>
                </dl>

                <ul className="text-xs text-slate-200 space-y-1.5 list-disc pl-4 mb-3">
                  {d.pros.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="text-xs text-slate-400 mb-5">
                  <strong className="text-slate-300">取舍：</strong>{d.cons}<br />
                  <strong className="text-slate-300">适合：</strong>{d.bestFor}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={d.href}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white text-slate-950 font-semibold text-sm hover:bg-cyan-200 transition"
                >
                  打开演示 →
                </a>
                {d.extraHref && (
                  <a
                    href={d.extraHref.href}
                    download
                    className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-amber-300/45 bg-amber-400/10 text-amber-200 font-semibold text-sm hover:bg-amber-400/20 transition"
                  >
                    ↓ {d.extraHref.label}
                  </a>
                )}
                <span className="mono text-[11px] text-slate-400 ml-auto">{d.href}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Codex Benchmark Table */}
      <section className="mb-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl font-bold">二、本地 Codex CLI 四态实测基准（已内嵌至 4 套 PPT 第 10–11 页）</h2>
            <p className="mono text-xs text-slate-400 mt-1">
              {results.meta.tool} · model={results.meta.model} · effort={results.meta.effort} · duration={results.meta.durationSec}s
            </p>
          </div>
          <span className="mono text-xs text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 rounded-full">
            Intelligent UI 比 Raw HTML 省 30.2% 体积
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="mono text-xs text-slate-400 border-b border-white/15">
                <th className="text-left py-2.5 pr-4">输出格式</th>
                <th className="text-right py-2.5 px-3">Chars</th>
                <th className="text-right py-2.5 px-3">Lines</th>
                <th className="text-right py-2.5 px-3">~Tokens*</th>
                <th className="text-left py-2.5 px-4 w-48">相对体积</th>
                <th className="text-center py-2.5 px-2">交互</th>
                <th className="text-center py-2.5 px-2">定制</th>
                <th className="text-center py-2.5 px-2">流式</th>
                <th className="text-left py-2.5 pl-3">移动端原生</th>
              </tr>
            </thead>
            <tbody>
              {formatEntries.map(([key, f]) => {
                const isHl = key === 'intelligent_ui'
                const pct = Math.round((f.metrics.chars / maxChars) * 100)
                return (
                  <tr key={key} className={`border-b border-white/10 ${isHl ? 'bg-cyan-500/10 font-semibold' : ''}`}>
                    <td className={`py-3 pr-4 ${isHl ? 'text-cyan-300' : 'text-slate-100'}`}>{f.label}</td>
                    <td className="py-3 px-3 text-right mono">{f.metrics.chars.toLocaleString()}</td>
                    <td className="py-3 px-3 text-right mono">{f.metrics.lines}</td>
                    <td className="py-3 px-3 text-right mono">~{f.metrics.approxTokens.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <div className="h-2 rounded bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded ${isHl ? 'bg-cyan-400' : key === 'raw_html' ? 'bg-rose-400' : key === 'prebuilt_card_json' ? 'bg-amber-400' : 'bg-slate-400'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-2 text-center">{f.qualitative.supportsLocalInteractivity ? '✅' : '❌'}</td>
                    <td className="py-3 px-2 text-center">{f.qualitative.supportsBespokeComparison ? '✅' : '❌'}</td>
                    <td className="py-3 px-2 text-center">{f.qualitative.streamingReady ? '✅' : '❌'}</td>
                    <td className="py-3 pl-3 text-xs text-slate-300">{f.qualitative.mobileNativeFit}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="mono text-[11px] text-slate-500 mt-3">
          场景：{results.meta.scenario} · *approxTokens = Math.ceil(chars / 4)
        </div>
      </section>

      {/* Quick Pick Guide */}
      <footer className="rounded-2xl border border-white/10 bg-black/30 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm">
        <div>
          <div className="font-bold text-white mb-1">三、怎么快速选？</div>
          <p className="text-slate-300 text-xs leading-relaxed m-0">
            重代码形变与演讲工具 → <strong>Slidev</strong> ｜ 追求丝滑转场动画 → <strong>Animotion (Svelte 5)</strong> ｜ 想直接复用 React 组件 → <strong>React + MDX</strong> ｜ 需要导出可编辑 PPTX → <strong>Marp</strong>
          </p>
        </div>
        <div className="mono text-xs text-slate-400 shrink-0">
          pnpm run verify:all · 本地一键构建校验
        </div>
      </footer>
    </div>
  )
}
