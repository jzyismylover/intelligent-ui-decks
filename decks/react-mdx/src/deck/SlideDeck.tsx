import React, { useEffect, useState, useCallback, ReactNode } from 'react'

export interface SlideMeta {
  title: string
  notes?: string
  content: ReactNode
}

export function SlideDeck({ slides, deckTitle }: { slides: SlideMeta[]; deckTitle: string }) {
  const readHash = () => {
    const n = Number(window.location.hash.replace('#', ''))
    return Number.isInteger(n) && n >= 1 && n <= slides.length ? n - 1 : 0
  }

  const [index, setIndex] = useState<number>(readHash)
  const [showNotes, setShowNotes] = useState(false)
  const [showGrid, setShowGrid] = useState(false)

  const go = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next))
    setIndex(clamped)
    window.history.replaceState(null, '', `#${clamped + 1}`)
  }, [slides.length])

  useEffect(() => {
    const onHashChange = () => setIndex(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [slides.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName) && e.key === ' ') {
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
      } else if (e.key === 'Escape') {
        setShowGrid(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go, showGrid])

  const current = slides[index]
  const pct = ((index + 1) / slides.length) * 100

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f6f2] swiss-grid-bg text-[#141413]">
      {/* Top Swiss hairline bar */}
      <header className="h-11 border-b border-[#d6d3cb] bg-[#f7f6f2]/90 backdrop-blur px-6 flex items-center justify-between text-xs mono shrink-0">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-[#1d4ed8]" />
          <span className="font-semibold tracking-tight">{deckTitle}</span>
          <span className="text-[#78716c]">/</span>
          <span className="text-[#57534e] truncate max-w-[40vw]">{current.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGrid((v) => !v)}
            className={`px-2 py-0.5 rounded border cursor-pointer ${showGrid ? 'bg-[#141413] text-white border-[#141413]' : 'border-[#d6d3cb] hover:border-[#141413]'}`}
          >
            [G] 网格
          </button>
          <button
            onClick={() => setShowNotes((v) => !v)}
            className={`px-2 py-0.5 rounded border cursor-pointer ${showNotes ? 'bg-[#1d4ed8] text-white border-[#1d4ed8]' : 'border-[#d6d3cb] hover:border-[#141413]'}`}
          >
            [S] 备注
          </button>
          <span className="ml-2 text-[#57534e] font-semibold">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      {/* Main 16:9 Stage */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-5 overflow-auto">
        <div className="mdx-slide w-full max-w-[1220px] min-h-[420px] lg:aspect-[16/9] bg-[#fffdf9] border border-[#d6d3cb] shadow-[0_24px_60px_rgba(20,20,19,0.08)] rounded-xl p-6 sm:p-10 flex flex-col justify-center overflow-auto relative">
          {current.content}
        </div>
      </main>

      {/* Bottom Controls + Progress */}
      <footer className="h-11 border-t border-[#d6d3cb] bg-[#f7f6f2]/95 px-6 flex items-center justify-between text-xs mono shrink-0 relative">
        <div className="absolute top-0 left-0 h-[2px] bg-[#1d4ed8] transition-all duration-300" style={{ width: `${pct}%` }} />
        <div className="text-[#78716c]">← / → / Space 翻页 · G 总览 · S 演讲备注</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="px-3 py-1 rounded border border-[#d6d3cb] bg-white disabled:opacity-35 cursor-pointer hover:border-[#141413]"
          >
            ← 上一页
          </button>
          <button
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            className="px-3 py-1 rounded border border-[#141413] bg-[#141413] text-white disabled:opacity-35 cursor-pointer"
          >
            下一页 →
          </button>
        </div>
      </footer>

      {/* Speaker Notes Drawer */}
      {showNotes && (
        <div className="fixed bottom-12 right-6 w-[460px] max-w-[90vw] bg-[#141413] text-[#f7f6f2] rounded-xl border border-stone-700 shadow-2xl p-4 z-40">
          <div className="flex items-center justify-between mb-2">
            <span className="mono text-[11px] uppercase tracking-wider text-blue-300">Speaker Notes · S{String(index + 1).padStart(2, '0')}</span>
            <button onClick={() => setShowNotes(false)} className="text-stone-400 hover:text-white text-xs cursor-pointer">关闭</button>
          </div>
          <p className="text-sm leading-relaxed text-stone-200 m-0">{current.notes || '本页暂无演讲备注。'}</p>
        </div>
      )}

      {/* Grid Overview Modal */}
      {showGrid && (
        <div className="fixed inset-0 bg-[#141413]/75 backdrop-blur-sm z-50 flex items-center justify-center p-8" onClick={() => setShowGrid(false)}>
          <div className="bg-[#f7f6f2] rounded-2xl border border-[#d6d3cb] max-w-5xl w-full max-h-[82vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold m-0">幻灯片总览（共 {slides.length} 页）</h3>
              <button onClick={() => setShowGrid(false)} className="mono text-xs px-2.5 py-1 border border-[#d6d3cb] rounded cursor-pointer">ESC 关闭</button>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {slides.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { go(i); setShowGrid(false) }}
                  className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${i === index ? 'border-[#1d4ed8] bg-blue-50 ring-2 ring-[#1d4ed8]/20' : 'border-[#d6d3cb] bg-white hover:border-[#141413]'}`}
                >
                  <div className="mono text-[10px] font-bold text-[#1d4ed8] mb-1">SLIDE {String(i + 1).padStart(2, '0')}</div>
                  <div className="text-xs font-semibold text-[#141413] leading-snug line-clamp-2">{s.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
