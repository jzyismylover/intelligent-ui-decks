import React, { useState } from 'react'
import results from '../../experiments/codex-intelligent-ui/results.json'
import {
  ArrowUpRightIcon,
  DeckPreviewThumb,
  DeckSlug,
  DownloadIcon,
  StatusPill,
} from './DeckPreviewThumb'
import { ComparisonGallery } from './ComparisonGallery'

interface DeckSpec {
  slug: DeckSlug
  name: string
  themeName: string
  stack: string
  href: string
  extraHref?: { label: string; href: string }
  authoring: string
  runtimeState: 'yes' | 'no'
  runtimeLabel: string
  exports: string
  signature: string
  tradeoff: string
  bestFor: string
}

const decks: DeckSpec[] = [
  {
    slug: 'slidev',
    name: 'Slidev 满血版',
    themeName: 'Obsidian Technical Blueprint',
    stack: 'Vue 3 · UnoCSS · Shiki Magic Move',
    href: '/slidev/',
    authoring: 'Markdown + 内嵌 Vue 架构组件',
    runtimeState: 'yes',
    runtimeLabel: '实时沙箱 + Magic Move',
    exports: 'Web SPA / PDF',
    signature: '开箱支持 Shiki 代码平滑形变动画、演讲者双屏备注与工程蓝图级 SVG 图解。',
    tradeoff: '深度绑定 Vue 3 生态，定制高阶版式需配合 UnoCSS 与自定义组件。',
    bestFor: '面向研发团队的重代码架构分享与现场实时 Demo',
  },
  {
    slug: 'animotion',
    name: 'Animotion 架构版',
    themeName: 'Kinetic Editorial Stage',
    stack: 'Svelte 5 Runes · Reveal.js 6 · Tailwind v4',
    href: '/animotion/',
    authoring: 'Svelte 5 组件 + 声明式 <Slide>',
    runtimeState: 'yes',
    runtimeLabel: 'Runes 状态 + 空间形变',
    exports: 'Web SPA',
    signature: '利用 Reveal.js data-auto-animate 实现跨页元素丝滑形变，搭配 Svelte 5 Runes 极简响应。',
    tradeoff: '偏向组件化舞台编排，纯文本速记效率略低于纯 Markdown 方案。',
    bestFor: '追求 Keynote 级空间过渡质感与现代前端交互手感',
  },
  {
    slug: 'react-mdx',
    name: 'React 19 + MDX 版',
    themeName: 'Swiss International Grid',
    stack: 'React 19 · @mdx-js/rollup · Tailwind v4',
    href: '/react-mdx/',
    authoring: 'MDX（与 Intelligent UI 语法同构）',
    runtimeState: 'yes',
    runtimeLabel: '16:9 缩放舞台 + G/S 面板',
    exports: 'Web SPA',
    signature: '1280×720 等比缩放瑞士网格画布，零黑盒自研播放器，支持 [G] 总览与 [S] 备注抽屉。',
    tradeoff: '多屏演讲同步与离线文档导出需基于浏览器打印按需扩展。',
    bestFor: 'React 技术栈团队，希望直接把生产业务组件嵌入演示稿',
  },
  {
    slug: 'marp',
    name: 'Marp 印刷专著版',
    themeName: 'Warm Print Monograph',
    stack: 'Marp CLI · Markdown · Editorial CSS',
    href: '/marp/',
    extraHref: { label: '下载 .pptx', href: '/marp/intelligent-ui.pptx' },
    authoring: '纯 Markdown + 内联矢量 SVG',
    runtimeState: 'no',
    runtimeLabel: '双状态快照（静态交付）',
    exports: 'Web HTML + 原生 .pptx',
    signature: '暖调书籍杂志排版，内联 SVG 架构图同时直出 Web HTML 与可编辑 PowerPoint 文件。',
    tradeoff: '无客户端 JS 状态运行时，交互页通过双状态静态对照呈现。',
    bestFor: '需要交付可编辑 PPTX 归档汇报、追求最低长期维护成本',
  },
]

type FormatKey = keyof typeof results.formats

const formatOrder: FormatKey[] = [
  'intelligent_ui',
  'raw_html',
  'prebuilt_card_json',
  'markdown',
]

const maxChars = Math.max(
  ...formatOrder.map((k) => results.formats[k].metrics.chars)
)
const rawHtmlChars = results.formats.raw_html.metrics.chars
const intelligentUiChars = results.formats.intelligent_ui.metrics.chars
const savingsPct = (((rawHtmlChars - intelligentUiChars) / rawHtmlChars) * 100).toFixed(1)

const narrativeStages = [
  { id: '01', slides: 'S03–S04', label: '三条老路的坑' },
  { id: '02', slides: 'S05–S06', label: '同题四态实测' },
  { id: '03', slides: 'S07–S10', label: '三层架构' },
  { id: '04', slides: 'S11–S14', label: '流式边界与试玩' },
]

export default function App() {
  const [selectedFormat, setSelectedFormat] = useState<FormatKey>('intelligent_ui')
  const activeFormat = results.formats[selectedFormat]

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14 text-zinc-100">
      {/* Studio Header */}
      <header className="pb-10 mb-12 border-b border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2 mono text-[11px] text-zinc-300">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30 text-sky-300 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              OPENAI ENGINEERING STUDY
            </span>
            <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 tabular whitespace-nowrap">
              14 SLIDES · 同源大纲
            </span>
            <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-400 tabular whitespace-nowrap">
              JOB {results.meta.jobId}
            </span>
          </div>
          <span className="mono text-xs text-zinc-400 tabular">
            Dec 2026 · Local Monorepo Preview
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              How OpenAI Built Intelligent UI
              <span className="block mt-1.5 text-sky-300 font-normal serif-accent italic text-3xl sm:text-[2.75rem]">
                Four Presentation Architectures, One Empirical Benchmark.
              </span>
            </h1>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed max-w-3xl">
              用一场轻松的技术分享拆开 OpenAI 的 Intelligent UI：从<strong>三条老路的坑</strong>、<strong>同题四态实测</strong>、<strong>三层架构</strong>聊到<strong>流式边界与现场试玩</strong>。四套前端版本共用同一份 14 页大纲和本机 <code className="text-sky-300 bg-white/5 px-1.5 py-0.5 rounded">Codex CLI</code> 实测数据，点开就能对比手感和表现。
            </p>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="分享目录（S01–S14）">
              {narrativeStages.map((stage) => (
                <span
                  key={stage.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111114] border border-white/10 text-[11px] text-zinc-300 whitespace-nowrap"
                >
                  <span className="mono text-sky-300 font-semibold tabular">{stage.id}</span>
                  <span>{stage.label}</span>
                  <span className="mono text-[10px] text-zinc-500 tabular">{stage.slides}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Bento KPI Summary */}
          <div className="lg:col-span-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-[#111114] border border-white/10 p-3.5 min-w-0">
              <div className="mono text-[10px] text-zinc-400 uppercase">Payload 缩减</div>
              <div className="mono text-lg sm:text-2xl font-bold text-sky-300 tabular mt-1">-{savingsPct}%</div>
              <div className="text-[11px] text-zinc-400 mt-0.5">相对 Raw HTML</div>
            </div>
            <div className="rounded-xl bg-[#111114] border border-white/10 p-3.5 min-w-0">
              <div className="mono text-[10px] text-zinc-400 uppercase">微交互延迟</div>
              <div className="mono text-lg sm:text-2xl font-bold text-white tabular mt-1">0 LLM</div>
              <div className="text-[11px] text-zinc-400 mt-0.5">端侧沙箱重算</div>
            </div>
            <div className="rounded-xl bg-[#111114] border border-white/10 p-3.5 min-w-0">
              <div className="mono text-[10px] text-zinc-400 uppercase">实测耗时</div>
              <div className="mono text-lg sm:text-2xl font-bold text-white tabular mt-1">{results.meta.durationSec}s</div>
              <div className="text-[11px] text-zinc-400 mt-0.5 truncate">{results.meta.model}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Section 1: 4 Candidate Decks with Live 16:9 Miniature Previews */}
      <section className="mb-14" aria-labelledby="decks-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <div className="mono text-[11px] text-sky-300 uppercase tracking-widest mb-1">01 · Deck Selection Studio</div>
            <h2 id="decks-heading" className="text-xl sm:text-2xl font-bold text-white">
              四套演示版本（含 16:9 预览图）
            </h2>
          </div>
          <span className="mono text-xs text-zinc-400">
            各自独立构建 · 共用 S01–S14 大纲与中文演讲备注
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {decks.map((d) => (
            <article
              key={d.slug}
              className="rounded-2xl bg-[#111114] border border-white/10 hover:border-white/25 transition-colors p-5 sm:p-6 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
            >
              <div>
                <DeckPreviewThumb slug={d.slug} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="mono text-[11px] text-sky-300 font-medium tracking-wide">
                    {d.themeName}
                  </span>
                  <StatusPill state={d.runtimeState} label={d.runtimeLabel} />
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-white">{d.name}</h3>
                  <span className="mono text-[11px] text-zinc-400 whitespace-nowrap">{d.exports}</span>
                </div>
                <div className="mono text-xs text-zinc-400 mt-1 mb-4">{d.stack}</div>

                <p className="text-sm text-zinc-200 leading-relaxed mb-4">
                  {d.signature}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs rounded-xl bg-zinc-950/80 border border-white/8 p-3.5 mb-5">
                  <div>
                    <dt className="text-zinc-400 mb-1">编写范式与适配</dt>
                    <dd className="text-zinc-200 font-medium">{d.authoring} · {d.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-zinc-400 mb-1">工程边界取舍</dt>
                    <dd className="text-zinc-300">{d.tradeoff}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/8">
                <a
                  href={d.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-100 text-zinc-950 font-semibold text-sm hover:bg-sky-300 transition-colors whitespace-nowrap"
                >
                  <span>进入演示舞台</span>
                  <ArrowUpRightIcon />
                </a>
                {d.extraHref && (
                  <a
                    href={d.extraHref.href}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 bg-white/[0.03] text-zinc-200 font-medium text-sm hover:border-white/40 hover:bg-white/[0.07] transition-colors whitespace-nowrap"
                  >
                    <DownloadIcon />
                    <span>{d.extraHref.label}</span>
                  </a>
                )}
                <span className="mono text-xs text-zinc-500 ml-auto">{d.href}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: 4-State Visual Output Comparison Gallery */}
      <ComparisonGallery />

      {/* Section 3: Codex CLI Four-Mode Empirical Benchmark + Raw Snippet Inspector */}
      <section
        className="mb-12 rounded-2xl bg-[#111114] border border-white/10 p-5 sm:p-7"
        aria-labelledby="benchmark-heading"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="mono text-[11px] text-sky-300 uppercase tracking-widest mb-1">
              03 · Empirical Codex Benchmark
            </div>
            <h2 id="benchmark-heading" className="text-xl sm:text-2xl font-bold text-white">
              本地 Codex CLI 四态真实产出基准与代码样本
            </h2>
            <p className="mono text-xs text-zinc-400 mt-1 tabular">
              {results.meta.tool} · model={results.meta.model} · effort={results.meta.effort} · readonly · {results.meta.durationSec}s
            </p>
          </div>
          <div className="mono text-[11px] sm:text-xs text-sky-300 bg-sky-400/10 border border-sky-400/30 px-3 sm:px-3.5 py-1.5 rounded-full tabular sm:whitespace-nowrap max-w-full">
            {intelligentUiChars.toLocaleString()} vs {rawHtmlChars.toLocaleString()} chars（省 {savingsPct}% 样板开销）
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse tabular">
            <thead>
              <tr className="mono text-[11px] uppercase tracking-wider text-zinc-400 border-b border-white/15">
                <th className="text-left py-3 pr-4">输出格式</th>
                <th className="text-right py-3 px-3">Chars</th>
                <th className="text-right py-3 px-3">Lines</th>
                <th className="text-right py-3 px-3">~Tokens*</th>
                <th className="text-left py-3 px-4 w-44">体积占比</th>
                <th className="text-left py-3 px-2.5">端侧交互</th>
                <th className="text-left py-3 px-2.5">定制对比</th>
                <th className="text-left py-3 px-2.5">流式就绪</th>
                <th className="text-left py-3 pl-3">移动端原生适配</th>
              </tr>
            </thead>
            <tbody>
              {formatOrder.map((key) => {
                const f = results.formats[key]
                const isHl = key === 'intelligent_ui'
                const pct = Math.round((f.metrics.chars / maxChars) * 100)
                return (
                  <tr
                    key={key}
                    className={`border-b border-white/8 transition-colors ${
                      isHl ? 'bg-sky-400/[0.08]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <td className={`py-3.5 pr-4 font-semibold ${isHl ? 'text-sky-300' : 'text-zinc-100'}`}>
                      {f.label}
                    </td>
                    <td className="py-3.5 px-3 text-right mono text-zinc-200">
                      {f.metrics.chars.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-3 text-right mono text-zinc-300">
                      {f.metrics.lines}
                    </td>
                    <td className={`py-3.5 px-3 text-right mono ${isHl ? 'text-sky-300 font-semibold' : 'text-zinc-300'}`}>
                      ~{f.metrics.approxTokens.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isHl
                                ? 'bg-sky-400'
                                : key === 'raw_html'
                                  ? 'bg-rose-400/85'
                                  : 'bg-zinc-400'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="mono text-[11px] text-zinc-400 w-9 text-right">{pct}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-2.5">
                      <StatusPill
                        state={f.qualitative.supportsLocalInteractivity ? 'yes' : 'no'}
                        label={f.qualitative.supportsLocalInteractivity ? '零往返' : '静态'}
                      />
                    </td>
                    <td className="py-3.5 px-2.5">
                      <StatusPill
                        state={f.qualitative.supportsBespokeComparison ? 'yes' : 'no'}
                        label={f.qualitative.supportsBespokeComparison ? '支持' : '受限'}
                      />
                    </td>
                    <td className="py-3.5 px-2.5">
                      <StatusPill
                        state={f.qualitative.streamingReady ? 'yes' : 'no'}
                        label={f.qualitative.streamingReady ? '渐进' : '需闭合'}
                      />
                    </td>
                    <td className="py-3.5 pl-3 text-xs text-zinc-300">
                      {f.qualitative.mobileNativeFit}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Interactive Raw Snippet Inspector */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="mono text-xs text-zinc-300 font-medium">
              看一眼真实生成的源码（点标签切换四种格式）：
            </span>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="四态原始代码样本">
              {formatOrder.map((key) => {
                const active = selectedFormat === key
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFormat(key)}
                    className={`mono text-xs px-3 py-1.5 rounded-lg border cursor-pointer transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-sky-400/15 border-sky-400/50 text-sky-200 font-semibold'
                        : 'bg-zinc-950 border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/25'
                    }`}
                  >
                    {results.formats[key].label.split('（')[0]}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <pre className="lg:col-span-8 m-0 p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs text-zinc-200 overflow-x-auto max-h-52 leading-relaxed">
              <code>{activeFormat.snippet}</code>
            </pre>
            <div className="lg:col-span-4 rounded-xl bg-zinc-950/70 border border-white/10 p-4 flex flex-col justify-between text-xs">
              <div className="space-y-3">
                <div>
                  <div className="mono text-[10px] uppercase text-emerald-300 mb-1">核心优势</div>
                  <p className="text-zinc-200 leading-relaxed m-0">{activeFormat.qualitative.strengths}</p>
                </div>
                <div>
                  <div className="mono text-[10px] uppercase text-rose-300 mb-1">架构短板 / 成本</div>
                  <p className="text-zinc-300 leading-relaxed m-0">{activeFormat.qualitative.weaknesses}</p>
                </div>
              </div>
              <div className="mono text-[11px] text-zinc-500 pt-3 mt-3 border-t border-white/8 truncate" title={activeFormat.rawPath}>
                源文件：{activeFormat.rawPath}
              </div>
            </div>
          </div>
        </div>

        <div className="mono text-[11px] text-zinc-500 mt-4">
          测试题：{results.meta.scenario} · *approxTokens = Math.ceil(chars / 4)
        </div>
      </section>

      {/* Quick Selection Footer */}
      <footer className="rounded-2xl border border-white/10 bg-[#111114]/80 px-6 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
        <div className="text-zinc-300 leading-relaxed">
          <strong className="text-white mr-2">怎么选：</strong>
          想讲代码形变和双屏备注选 <strong className="text-sky-300">Slidev</strong> · 想要丝滑过渡动效选 <strong className="text-zinc-100">Animotion</strong> · 想直接嵌入 React 业务组件选 <strong className="text-zinc-100">React + MDX</strong> · 要交付可编辑 PPT 选 <strong className="text-zinc-100">Marp (.pptx)</strong>
        </div>
        <div className="mono text-zinc-400 shrink-0">
          pnpm run verify:all · 一键跑通构建校验
        </div>
      </footer>
    </div>
  )
}
