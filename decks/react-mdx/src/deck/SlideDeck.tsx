import React, { useEffect, useState, useCallback, useRef, ReactNode } from 'react'

export interface SlideMeta {
  title: string
  notes?: string
  content: ReactNode
}

const STAGE_W = 1280
const STAGE_H = 720

export function SlideDeck({ slides, deckTitle }: { slides: SlideMeta[]; deckTitle: string }) {
  const readHash = () => {
    const n = Number(window.location.hash.replace('#', ''))
    return Number.isInteger(n) && n >= 1 && n <= slides.length ? n - 1 : 0
  }

  const [index, setIndex] = useState<number>(readHash)
  const [showNotes, setShowNotes] = useState(false)
  const [showGrid, setShowGrid] = useState(false)
  const [scale, setScale] = useState<number | null>(null)
  const hostRef = useRef<HTMLElement | null>(null)

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, next))
      setIndex(clamped)
      window.history.replaceState(null, '', `#${clamped + 1}`)
    },
    [slides.length]
  )

  useEffect(() => {
    const onHashChange = () => setIndex(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [slides.length])

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    const updateScale = () => {
      if (window.innerWidth < 768) {
        setScale(null)
        return
      }
      const padX = 36
      const padY = 28
      const availW = Math.max(320, el.clientWidth - padX)
      const availH = Math.max(240, el.clientHeight - padY)
      const nextScale = Math.min(availW / STAGE_W, availH / STAGE_H, 1.2)
      setScale(Number(nextScale.toFixed(4)))
    }

    updateScale()
    const ro = new ResizeObserver(updateScale)
    ro.observe(el)
    window.addEventListener('resize', updateScale)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName) &&
        e.key === ' '
      ) {
        return
      }
      if (e.key === 'Escape') {
        setShowGrid(false)
        setShowNotes(false)
        return
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (!showGrid) {
          e.preventDefault()
          go(index + 1)
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (!showGrid) {
          e.preventDefault()
          go(index - 1)
        }
      } else if (e.key.toLowerCase() === 'g') {
        setShowGrid((v) => !v)
      } else if (e.key.toLowerCase() === 's') {
        setShowNotes((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go, showGrid])

  const current = slides[index]
  const pct = ((index + 1) / slides.length) * 100

  return (
    <div className="min-h-[100dvh] h-[100dvh] flex flex-col bg-[#f5f3ec] swiss-grid-bg text-[#121211] overflow-hidden">
      {/* Top Swiss Hairline Bar */}
      <header className="h-11 border-b border-[#d6d3cb] bg-[#f5f3ec]/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between text-xs mono shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <a
            href="/"
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-[#d6d3cb] bg-white text-[#121211] hover:border-[#121211] transition-colors whitespace-nowrap"
          >
            ← 门户
          </a>
          <span className="inline-block w-2 h-2 rounded-full bg-[#1e40af] shrink-0" />
          <span className="font-bold tracking-tight whitespace-nowrap hidden sm:inline">{deckTitle}</span>
          <span className="text-[#78716c] hidden sm:inline">/</span>
          <span className="text-[#57534e] truncate max-w-[38vw]">{current.title}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0 tabular">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`px-2.5 py-0.5 rounded border cursor-pointer whitespace-nowrap ${
              showGrid
                ? 'bg-[#121211] text-white border-[#121211]'
                : 'bg-white border-[#d6d3cb] hover:border-[#121211]'
            }`}
          >
            [G] 总览
          </button>
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`px-2.5 py-0.5 rounded border cursor-pointer whitespace-nowrap ${
              showNotes
                ? 'bg-[#1e40af] text-white border-[#1e40af]'
                : 'bg-white border-[#d6d3cb] hover:border-[#121211]'
            }`}
          >
            [S] 备注
          </button>
          <span className="ml-1.5 text-[#121211] font-bold whitespace-nowrap">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      {/* Main 16:9 Scaled Architectural Stage (Fluid fallback on <768px) */}
      <main
        ref={hostRef}
        className={`flex-1 flex items-center justify-center ${
          scale === null ? 'overflow-y-auto p-3 items-start' : 'overflow-hidden'
        }`}
      >
        {scale !== null ? (
          <div
            style={{
              width: `${Math.round(STAGE_W * scale)}px`,
              height: `${Math.round(STAGE_H * scale)}px`,
            }}
            className="relative shrink-0"
          >
            <div
              style={{
                width: `${STAGE_W}px`,
                height: `${STAGE_H}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
              className="mdx-slide bg-[#fffdf9] border border-[#121211] shadow-[0_24px_60px_rgba(18,18,17,0.09)] rounded-lg px-14 py-10 flex flex-col justify-between overflow-hidden relative"
            >
              {/* Subtle Swiss Architectural Corner Marks */}
              <div className="flex items-center justify-between mono text-[10px] text-[#78716c] border-b border-[#e7e5dd] pb-2.5 shrink-0 tabular">
                <span>OPENAI INTELLIGENT UI · SWISS ARCHITECTURAL EDITION</span>
                <span>SHEET S{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="my-auto py-2">{current.content}</div>
              <div className="flex items-center justify-between mono text-[10px] text-[#78716c] border-t border-[#e7e5dd] pt-2 shrink-0 tabular">
                <span>REACT 19 + MDX RUNTIME</span>
                <span>16:9 SCALED CANVAS · {STAGE_W}×{STAGE_H}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mdx-slide w-full bg-[#fffdf9] border border-[#121211] rounded-lg p-5 shadow-sm">
            {current.content}
          </div>
        )}
      </main>

      {/* Bottom Controls + Progress */}
      <footer className="h-11 border-t border-[#d6d3cb] bg-[#f5f3ec]/95 px-4 sm:px-6 flex items-center justify-between text-xs mono shrink-0 relative">
        <div
          className="absolute top-0 left-0 h-[2px] bg-[#1e40af] transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
        <div className="text-[#57534e] truncate mr-2">
          ← / → / Space 翻页 · G 网格总览 · S 演讲备注
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="px-3 py-1 rounded border border-[#d6d3cb] bg-white disabled:opacity-35 cursor-pointer hover:border-[#121211] whitespace-nowrap"
          >
            ← 上一页
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            className="px-3 py-1 rounded border border-[#121211] bg-[#121211] text-white disabled:opacity-35 cursor-pointer hover:bg-[#1e40af] hover:border-[#1e40af] whitespace-nowrap"
          >
            下一页 →
          </button>
        </div>
      </footer>

      {/* Speaker Notes Drawer (Dismissible via Escape or outside click) */}
      {showNotes && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowNotes(false)}
        >
          <div
            className="fixed bottom-13 right-6 w-[460px] max-w-[92vw] bg-[#121211] text-[#f5f3ec] rounded-xl border border-stone-700 shadow-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="mono text-[11px] uppercase tracking-wider text-blue-300 tabular">
                Speaker Notes · S{String(index + 1).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="mono text-stone-300 hover:text-white text-xs px-2 py-0.5 border border-stone-700 rounded cursor-pointer"
              >
                ESC 关闭
              </button>
            </div>
            <p className="text-sm leading-relaxed text-stone-200 m-0">
              {current.notes || '本页暂无演讲备注。'}
            </p>
          </div>
        </div>
      )}

      {/* Grid Overview Modal */}
      {showGrid && (
        <div
          className="fixed inset-0 bg-[#121211]/75 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowGrid(false)}
        >
          <div
            className="bg-[#f5f3ec] rounded-xl border border-[#121211] max-w-5xl w-full max-h-[82vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold m-0 tabular">幻灯片总览（共 {slides.length} 页）</h3>
              <button
                type="button"
                onClick={() => setShowGrid(false)}
                className="mono text-xs px-2.5 py-1 bg-white border border-[#121211] rounded cursor-pointer"
              >
                ESC 关闭
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 tabular">
              {slides.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    go(i)
                    setShowGrid(false)
                  }}
                  className={`text-left p-3.5 rounded-lg border transition cursor-pointer ${
                    i === index
                      ? 'border-[#1e40af] bg-blue-50 ring-2 ring-[#1e40af]/20'
                      : 'border-[#d6d3cb] bg-white hover:border-[#121211]'
                  }`}
                >
                  <div className="mono text-[10px] font-bold text-[#1e40af] mb-1">
                    SLIDE {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="text-xs font-semibold text-[#121211] leading-snug line-clamp-2">
                    {s.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
