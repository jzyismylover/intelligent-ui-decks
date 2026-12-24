import React, { useEffect, useState } from 'react'
import results from '../../experiments/codex-intelligent-ui/results.json'
import stateIntelligentUiImg from '../../content/assets/state-intelligent-ui.png'
import stateRawHtmlImg from '../../content/assets/state-raw-html.png'
import statePrebuiltImg from '../../content/assets/state-prebuilt.png'
import stateMarkdownImg from '../../content/assets/state-markdown.png'
import compareQuadImg from '../../content/assets/compare-quad.png'
import { StatusPill } from './DeckPreviewThumb'

type FormatKey = keyof typeof results.formats

interface GalleryItem {
  key: FormatKey
  index: string
  image: string
  title: string
  calloutTone: 'good' | 'warn' | 'muted'
  calloutTitle: string
  calloutText: string
  highlightBadge?: string
}

const rawChars = results.formats.raw_html.metrics.chars
const iuiChars = results.formats.intelligent_ui.metrics.chars
const savingsPct = (((rawChars - iuiChars) / rawChars) * 100).toFixed(1)

const galleryItems: GalleryItem[] = [
  {
    key: 'intelligent_ui',
    index: '04',
    image: stateIntelligentUiImg,
    title: 'Intelligent UI (MDX + JSX)',
    calloutTone: 'good',
    calloutTitle: '推荐形态 · 原生微应用',
    calloutText: '暗色气泡无缝融合，°C/°F 切换、1–5 天滑块与动态勾选清单零 LLM 往返，流式增量可渲染。',
    highlightBadge: `-${savingsPct}% vs Raw HTML`,
  },
  {
    key: 'raw_html',
    index: '03',
    image: stateRawHtmlImg,
    title: 'Raw HTML + CSS + JS',
    calloutTone: 'warn',
    calloutTitle: '痛点 · 白底 WebView 割裂',
    calloutText: '暗色对话内嵌刺眼白底 iframe 与默认滚动条，前 28 行全为样式样板，需等标签闭合才能渲染。',
  },
  {
    key: 'prebuilt_card_json',
    index: '02',
    image: statePrebuiltImg,
    title: 'Prebuilt Card JSON',
    calloutTone: 'warn',
    calloutTitle: '痛点 · Schema 组合爆炸',
    calloutText: '单城原生卡片外观精致，但固定契约无法表达双城温差计算、单位切换与动态行李清单。',
  },
  {
    key: 'markdown',
    index: '01',
    image: stateMarkdownImg,
    title: 'Markdown',
    calloutTone: 'muted',
    calloutTitle: '基线 · 静态文本表格',
    calloutText: 'Token 最省且流式最稳，但纯静态无交互；切换温度单位或调整行程天数只能再次追问模型。',
  },
]

interface LightboxState {
  image: string
  title: string
  subtitle: string
  note: string
}

function ZoomIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 10.5L13.5 13.5M7 5V9M5 7H9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function LightboxModal({
  item,
  onClose,
}: {
  item: LightboxState
  onClose: () => void
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} 放大预览`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl rounded-2xl bg-[#111114] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-white/10">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-white truncate">{item.title}</h3>
            <p className="mono text-[11px] text-zinc-400 tabular truncate mt-0.5">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭预览"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/15 bg-zinc-900 text-zinc-200 hover:border-sky-400/50 hover:text-sky-200 text-xs mono cursor-pointer shrink-0 transition-colors"
          >
            <CloseIcon />
            <span>Esc</span>
          </button>
        </div>
        <div className="bg-[#09090b] p-2 sm:p-4 max-h-[75dvh] overflow-auto flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-auto max-h-[68dvh] object-contain rounded-lg border border-white/10"
          />
        </div>
        <div className="px-4 py-2.5 sm:px-5 border-t border-white/10 text-xs text-zinc-300 leading-relaxed">
          {item.note}
        </div>
      </div>
    </div>
  )
}

function StateCardHeader({
  item,
  chars,
  approxTokens,
}: {
  item: GalleryItem
  chars: number
  approxTokens: number
}) {
  const isPrimary = item.key === 'intelligent_ui'
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className={`mono text-[10px] font-semibold px-1.5 py-0.5 rounded border tabular shrink-0 ${
            isPrimary
              ? 'bg-sky-400/15 border-sky-400/40 text-sky-200'
              : 'bg-zinc-900 border-white/15 text-zinc-300'
          }`}
        >
          {item.index}
        </span>
        <h3 className={`text-sm sm:text-base font-bold truncate ${isPrimary ? 'text-sky-200' : 'text-white'}`}>
          {item.title}
        </h3>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 mono text-[11px] tabular">
        {item.highlightBadge && (
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-400/35 text-emerald-300 whitespace-nowrap">
            {item.highlightBadge}
          </span>
        )}
        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-white/12 text-zinc-200 whitespace-nowrap">
          {chars.toLocaleString()}c · ~{approxTokens.toLocaleString()} tok
        </span>
      </div>
    </div>
  )
}

function StateCard({
  item,
  onZoom,
}: {
  item: GalleryItem
  onZoom: (payload: LightboxState) => void
}) {
  const f = results.formats[item.key]
  const isPrimary = item.key === 'intelligent_ui'
  const calloutClass =
    item.calloutTone === 'good'
      ? 'text-emerald-300'
      : item.calloutTone === 'warn'
        ? 'text-rose-300'
        : 'text-zinc-300'

  const openZoom = () =>
    onZoom({
      image: item.image,
      title: `${item.index} · ${item.title}`,
      subtitle: `${f.metrics.chars.toLocaleString()} chars · ${f.metrics.lines} lines · ~${f.metrics.approxTokens.toLocaleString()} tokens`,
      note: item.calloutText,
    })

  return (
    <article
      className={`rounded-2xl border p-4 sm:p-5 flex flex-col gap-3.5 transition-colors min-w-0 ${
        isPrimary
          ? 'bg-sky-400/[0.05] border-sky-400/35 hover:border-sky-400/60'
          : 'bg-zinc-950/75 border-white/10 hover:border-white/25'
      }`}
    >
      <StateCardHeader
        item={item}
        chars={f.metrics.chars}
        approxTokens={f.metrics.approxTokens}
      />
      <button
        type="button"
        onClick={openZoom}
        aria-label={`放大查看 ${item.title} 渲染截图`}
        className="group relative block w-full aspect-[1520/960] rounded-xl overflow-hidden border border-white/12 bg-[#09090b] cursor-zoom-in text-left"
      >
        <img
          src={item.image}
          alt={`${item.title} 实测渲染截图`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
          loading="lazy"
        />
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/75 border border-white/15 text-[10px] mono text-zinc-200 opacity-90 group-hover:opacity-100 group-hover:border-sky-400/50 transition-colors">
          <ZoomIcon />
          <span>放大</span>
        </span>
      </button>
      <div className="flex flex-col gap-2.5 flex-1 justify-between">
        <div>
          <div className={`mono text-[10px] uppercase tracking-wider font-semibold ${calloutClass}`}>
            {item.calloutTitle}
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed mt-1 m-0">{item.calloutText}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/8">
          <StatusPill state={f.qualitative.streamingReady ? 'yes' : 'no'} label={f.qualitative.streamingReady ? '流式渐进' : '需闭合'} />
          <StatusPill state={f.qualitative.supportsLocalInteractivity ? 'yes' : 'no'} label={f.qualitative.supportsLocalInteractivity ? '本地交互' : '静态'} />
          <StatusPill state={f.qualitative.supportsBespokeComparison ? 'yes' : 'no'} label={f.qualitative.supportsBespokeComparison ? '定制对比' : 'Schema 写死'} />
        </div>
      </div>
    </article>
  )
}

function QuadPosterView({ onZoom }: { onZoom: () => void }) {
  return (
    <div className="rounded-2xl border border-white/12 bg-zinc-950 p-2.5 sm:p-4">
      <button
        type="button"
        onClick={onZoom}
        aria-label="放大查看四宫格对比海报"
        className="group relative block w-full aspect-[2400/1380] rounded-xl overflow-hidden border border-white/10 bg-[#09090b] cursor-zoom-in"
      >
        <img
          src={compareQuadImg}
          alt="四态视觉与 Token 对比四宫格海报"
          className="w-full h-full object-contain"
          loading="lazy"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 border border-white/20 text-[11px] mono text-zinc-200 group-hover:border-sky-400/50 transition-colors">
          <ZoomIcon />
          <span>全屏检视</span>
        </span>
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 px-1 mono text-[11px] text-zinc-400 tabular">
        <span>content/assets/compare-quad.png · 2400×1380</span>
        <span className="text-emerald-300">
          Intelligent UI {iuiChars.toLocaleString()}c vs Raw HTML {rawChars.toLocaleString()}c (-{savingsPct}%)
        </span>
      </div>
    </div>
  )
}

export function ComparisonGallery() {
  const [viewMode, setViewMode] = useState<'grid' | 'quad'>('grid')
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const openQuadLightbox = () =>
    setLightbox({
      image: compareQuadImg,
      title: '四态渲染全景海报（compare-quad.png）',
      subtitle: `Job ${results.meta.jobId} · ${results.meta.tool} · ${results.meta.model} · -${savingsPct}% vs Raw HTML`,
      note: '同一道题跑出来的四张实测效果图并排对照：Markdown / Prebuilt Card JSON / Raw HTML + CSS + JS / Intelligent UI。',
    })

  return (
    <section
      className="mb-12 rounded-2xl bg-[#111114] border border-white/10 p-5 sm:p-7"
      aria-labelledby="gallery-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="min-w-0">
          <div className="mono text-[11px] text-sky-300 uppercase tracking-widest mb-1">
            02 · Four-State Visual Comparison
          </div>
          <h2 id="gallery-heading" className="text-xl sm:text-2xl font-bold text-white">
            同一道题，四种方案长什么样？
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed max-w-2xl">
            让 Codex 回答同一个问题（东京 vs 旧金山 5 天天气、算温差、切 °C/°F、按 1–5 天调行李清单），直接看四种输出做出来的界面差别。点任意卡片可放大看细节。
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-xl bg-zinc-950 border border-white/10 shrink-0" role="tablist" aria-label="对比视图切换">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'grid'}
            onClick={() => setViewMode('grid')}
            className={`mono text-xs px-3 py-1.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              viewMode === 'grid'
                ? 'bg-sky-400/15 text-sky-200 border border-sky-400/40 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
            }`}
          >
            四态分卡
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'quad'}
            onClick={() => setViewMode('quad')}
            className={`mono text-xs px-3 py-1.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              viewMode === 'quad'
                ? 'bg-sky-400/15 text-sky-200 border border-sky-400/40 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
            }`}
          >
            四宫格海报
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {galleryItems.map((item) => (
            <StateCard key={item.key} item={item} onZoom={setLightbox} />
          ))}
        </div>
      ) : (
        <QuadPosterView onZoom={openQuadLightbox} />
      )}

      {lightbox && <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  )
}
