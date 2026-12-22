import { defineConfig } from 'unocss'

export default defineConfig({
  shortcuts: {
    'glass-card': 'rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md',
    'pill-cyan': 'inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 text-xs font-mono text-cyan-300',
    'pill-amber': 'inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-0.5 text-xs font-mono text-amber-300',
    'pill-emerald': 'inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-0.5 text-xs font-mono text-emerald-300',
    'pill-rose': 'inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-400/10 px-3 py-0.5 text-xs font-mono text-rose-300',
  },
})
