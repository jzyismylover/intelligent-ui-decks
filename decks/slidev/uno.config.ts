import { defineConfig } from 'unocss'

export default defineConfig({
  shortcuts: {
    'bp-panel': 'rounded-xl border border-slate-400/16 bg-[#0c1220]/88 backdrop-blur-sm',
    'bp-panel-accent': 'rounded-xl border border-sky-400/38 bg-sky-500/[0.06] backdrop-blur-sm',
    'bp-kicker': 'inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-mono tracking-wider text-sky-300 uppercase whitespace-nowrap',
    'bp-chip': 'inline-flex items-center gap-1 rounded-full border border-slate-400/22 bg-slate-900/80 px-2.5 py-0.5 text-[11px] font-mono text-slate-300 whitespace-nowrap',
    'bp-badge-ok': 'inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-300 whitespace-nowrap',
    'bp-badge-no': 'inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 text-[11px] font-medium text-rose-300 whitespace-nowrap',
  },
})
