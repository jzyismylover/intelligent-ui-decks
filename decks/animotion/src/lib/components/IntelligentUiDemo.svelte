<script lang="ts">
  import { onDestroy } from 'svelte'

  interface ForecastRow {
    day: string
    tkHi: number
    tkLo: number
    tkCond: string
    sfHi: number
    sfLo: number
    sfCond: string
  }

  let unit = $state<'C' | 'F'>('C')
  let days = $state(3)
  let cookies = $state(10)
  let checked = $state<Record<string, boolean>>({})
  let stage = $state<1 | 2 | 3>(3)
  let isStreaming = $state(false)
  let preservedFromChunk = $state<number | null>(null)
  let timers: ReturnType<typeof setTimeout>[] = []

  const forecast: ForecastRow[] = [
    { day: 'Mon', tkHi: 18, tkLo: 11, tkCond: 'Sunny', sfHi: 15, sfLo: 9, sfCond: 'Partly Cloudy' },
    { day: 'Tue', tkHi: 20, tkLo: 12, tkCond: 'Clear', sfHi: 14, sfLo: 9, sfCond: 'Foggy' },
    { day: 'Wed', tkHi: 17, tkLo: 10, tkCond: 'Light Rain', sfHi: 16, sfLo: 10, sfCond: 'Breezy' },
    { day: 'Thu', tkHi: 19, tkLo: 12, tkCond: 'Cloudy', sfHi: 17, sfLo: 11, sfCond: 'Sunny' },
    { day: 'Fri', tkHi: 21, tkLo: 13, tkCond: 'Sunny', sfHi: 16, sfLo: 10, sfCond: 'Partly Cloudy' },
  ]

  const stageChunks: Record<1 | 2 | 3, string> = {
    1: `// Chunk #1: Header & KPI summary\nconst [unit, setUnit] = useState('C');\nconst [days, setDays] = useState(3);\n\n<Badge>Tokyo avg {diff} warmer</Badge>\n// Pending: <Table />, <Checklist />...`,
    2: `// Chunk #2: Forecast Table ready\n<Grid cols={2}>\n  <Toggle options={['C','F']} value={unit} />\n  <Slider min={1} max={5} value={days} />\n</Grid>\n<Table rows={forecast.slice(0, days)} />\n// Pending AST: <Checklist items={...} />`,
    3: `// Chunk #3: Checklist mounted (Complete)\n<Grid cols={2}>\n  <Toggle options={['C','F']} value={unit} />\n  <Slider min={1} max={5} value={days} />\n</Grid>\n<Table rows={forecast.slice(0, days)} />\n<Checklist items={packing(days)} />\n<Button onClick={() => setN(n+1)}>Sell ({n})</Button>`,
  }

  const fmt = (c: number) => (unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)
  const slice = $derived(forecast.slice(0, days))
  const progress = $derived(stage === 1 ? 34 : stage === 2 ? 68 : 100)

  const avgDiff = $derived.by(() => {
    const tk = slice.reduce((s, r) => s + r.tkHi, 0) / slice.length
    const sf = slice.reduce((s, r) => s + r.sfHi, 0) / slice.length
    const d = tk - sf
    return unit === 'C' ? `+${d.toFixed(1)}°C` : `+${((d * 9) / 5).toFixed(1)}°F`
  })

  const packing = $derived.by(() => {
    const rain = slice.some((r) => r.tkCond.includes('Rain'))
    const breeze = slice.some((r) => r.sfCond.includes('Fog') || r.sfCond.includes('Breezy'))
    return [
      { id: 'tops', text: `透气上衣 × ${days}`, hi: false },
      { id: 'jacket', text: breeze ? '防风薄外套（SF 海雾）' : '轻薄针织衫', hi: breeze },
      { id: 'umbrella', text: rain ? '折叠伞（东京周三小雨）' : '太阳镜（前 2 天晴）', hi: rain },
      { id: 'shoes', text: days >= 4 ? '步行鞋 + 备用袜 × 4' : '轻量运动鞋', hi: false },
    ]
  })

  function clearTimers() {
    for (const t of timers) clearTimeout(t)
    timers = []
  }

  function markMidStreamEdit() {
    if (isStreaming && stage < 3) {
      preservedFromChunk = stage
    }
  }

  function setUnit(next: 'C' | 'F') {
    unit = next
    markMidStreamEdit()
  }

  function onDaysInput() {
    markMidStreamEdit()
  }

  function replayStreaming() {
    clearTimers()
    preservedFromChunk = null
    isStreaming = true
    stage = 1
    timers.push(
      setTimeout(() => {
        stage = 2
      }, 1500),
      setTimeout(() => {
        stage = 3
        isStreaming = false
      }, 3600),
    )
  }

  function badgeText(): string {
    if (preservedFromChunk === null) return ''
    if (stage < 3) return `State Preserved · Chunk #${preservedFromChunk} → #${stage}`
    return `State Preserved · Chunk #${preservedFromChunk} → #3`
  }

  onDestroy(clearTimers)
</script>

<div class="grid grid-cols-12 gap-4 mt-2.5 text-left tabular">
  <div class="col-span-5 kinetic-card p-4 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-2">
        <span class="mono text-[11px] text-indigo-300 uppercase tracking-wider">3-Stage Stream · #{stage}</span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 mono text-[11px] px-2.5 py-1 rounded-md bg-indigo-500/20 border border-indigo-400/50 text-indigo-100 hover:bg-indigo-500/35 cursor-pointer whitespace-nowrap"
          onclick={replayStreaming}
        >
          <svg class="w-3 h-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <polygon points="4,3 13,8 4,13" />
          </svg>
          <span>{isStreaming ? `Streaming #${stage}/3` : 'Replay Streaming'}</span>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-1.5 mb-2.5 mono text-[10px]">
        <div class={`px-2 py-1 rounded border text-center ${stage >= 1 ? 'border-indigo-400/50 bg-indigo-500/18 text-indigo-100' : 'border-white/10 text-slate-500'}`}>
          1 · Header
        </div>
        <div class={`px-2 py-1 rounded border text-center ${stage >= 2 ? 'border-indigo-400/50 bg-indigo-500/18 text-indigo-100' : 'border-white/10 text-slate-500'}`}>
          2 · Table+Skel
        </div>
        <div class={`px-2 py-1 rounded border text-center ${stage >= 3 ? 'border-emerald-400/50 bg-emerald-500/16 text-emerald-200' : 'border-white/10 text-slate-500'}`}>
          3 · Checklist
        </div>
      </div>

      <pre class="mono text-[10.5px] leading-relaxed bg-[#050712] border border-indigo-200/12 rounded-lg p-3 text-indigo-100 whitespace-pre-wrap m-0 min-h-[168px]">{stageChunks[stage]}{#if isStreaming}<span class="inline-block w-1.5 h-3 bg-indigo-400 ml-0.5 animate-pulse"></span>{/if}</pre>
    </div>

    <div class="mt-3 space-y-2">
      {#if preservedFromChunk !== null}
        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/16 border border-emerald-400/45 text-emerald-200 mono text-[10.5px] font-semibold">
          <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
            <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <span>{badgeText()}</span>
        </div>
      {:else}
        <div class="mono text-[10px] text-slate-400">
          点 Replay Streaming 后趁流式还没走完切 °F 或拖滑块，看看状态会不会丢。
        </div>
      {/if}
      <div>
        <div class="flex justify-between mono text-[10px] text-slate-400 mb-1">
          <span>Svelte 5 Runes Sandbox</span>
          <span>{progress}% · 0 LLM Calls</span>
        </div>
        <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div class="h-full bg-indigo-400 transition-all duration-300" style={`width:${progress}%`}></div>
        </div>
      </div>
    </div>
  </div>

  <div class="col-span-7 kinetic-card-accent p-4 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between pb-2.5 mb-2.5 border-b border-indigo-200/14">
        <div>
          <div class="flex items-center gap-2">
            <span class={`w-2 h-2 rounded-full ${isStreaming ? 'bg-amber-300 animate-pulse' : 'bg-emerald-400'}`}></span>
            <span class="text-base font-bold text-white">Tokyo vs. San Francisco</span>
          </div>
          <div class="mono text-xs text-indigo-200 mt-0.5">Tokyo avg {avgDiff} warmer · {days} days</div>
        </div>
        <div class="flex items-center gap-3">
          <div class="inline-flex rounded-lg bg-[#050712] border border-indigo-200/20 p-0.5 mono text-xs">
            <button
              type="button"
              class={`px-2.5 py-0.5 rounded cursor-pointer ${unit === 'C' ? 'bg-indigo-400 text-slate-950 font-bold' : 'text-slate-300'}`}
              onclick={() => setUnit('C')}
            >°C</button>
            <button
              type="button"
              class={`px-2.5 py-0.5 rounded cursor-pointer ${unit === 'F' ? 'bg-indigo-400 text-slate-950 font-bold' : 'text-slate-300'}`}
              onclick={() => setUnit('F')}
            >°F</button>
          </div>
          <label class="flex items-center gap-1.5 mono text-xs text-slate-300">
            <span class="w-5 text-right">{days}d</span>
            <input type="range" min="1" max="5" bind:value={days} oninput={onDaysInput} class="w-20 accent-indigo-400" />
          </label>
        </div>
      </div>

      <div class="min-h-[154px] mb-2.5">
        {#if stage < 2}
          <div class="space-y-2 pt-2" aria-label="Forecast table streaming skeleton">
            <div class="mono text-[10px] text-indigo-200/80 mb-1">Pending AST: &lt;Table /&gt; — Skeleton lock-height</div>
            <div class="h-6 rounded skeleton-bar"></div>
            <div class="h-6 rounded skeleton-bar"></div>
            <div class="h-6 rounded skeleton-bar w-11/12"></div>
            <div class="h-6 rounded skeleton-bar w-4/5"></div>
          </div>
        {:else}
          <table class="w-full text-xs border-collapse">
            <thead>
              <tr class="text-slate-400 border-b border-indigo-200/15 mono text-[10.5px]">
                <th class="text-left py-1.5">Day</th>
                <th class="text-left py-1.5">Tokyo</th>
                <th class="text-left py-1.5">San Francisco</th>
                <th class="text-right py-1.5">Hi Δ</th>
              </tr>
            </thead>
            <tbody>
              {#each slice as r (r.day)}
                <tr class="border-b border-white/8">
                  <td class="py-1.5 mono text-slate-300">{r.day}</td>
                  <td class="py-1.5"><span class="text-white font-semibold">{fmt(r.tkHi)}</span> / {fmt(r.tkLo)} <span class="text-slate-400">{r.tkCond}</span></td>
                  <td class="py-1.5"><span class="text-indigo-200 font-semibold">{fmt(r.sfHi)}</span> / {fmt(r.sfLo)} <span class="text-slate-400">{r.sfCond}</span></td>
                  <td class="py-1.5 text-right mono text-emerald-300">+{unit === 'C' ? r.tkHi - r.sfHi : Math.round(((r.tkHi - r.sfHi) * 9) / 5)}°{unit}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        {/if}
      </div>
    </div>

    <div class="grid grid-cols-12 gap-3 items-center">
      <div class="col-span-8 min-h-[58px] flex flex-col justify-center">
        {#if stage < 3}
          <div class="rounded-lg border border-indigo-300/30 bg-[#070914] p-2.5" aria-label="Packing checklist streaming skeleton">
            <div class="mono text-[10px] text-amber-200 mb-1.5">Streaming Skeleton · 清单占位锁高（防跳动）</div>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="h-5 rounded skeleton-bar"></div>
              <div class="h-5 rounded skeleton-bar"></div>
            </div>
          </div>
        {:else}
          <div class="flex flex-wrap gap-1.5">
            {#each packing as p (p.id)}
              <button
                type="button"
                class={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] cursor-pointer transition ${
                  checked[p.id]
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 line-through'
                    : p.hi
                      ? 'bg-indigo-500/20 border-indigo-400/45 text-indigo-100'
                      : 'bg-white/5 border-white/15 text-slate-200'
                }`}
                onclick={() => (checked[p.id] = !checked[p.id])}
              >
                <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
                  {#if checked[p.id]}
                    <path d="M4.5 7.2L6.3 9L9.6 5.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  {/if}
                </svg>
                <span>{p.text}</span>
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <div class="col-span-4 rounded-xl bg-[#050712] border border-indigo-300/25 p-2.5 flex items-center justify-between">
        <div>
          <div class="mono text-[10px] text-slate-400">Cookie Stand</div>
          <div class="mono text-sm font-bold text-white">${cookies * 2}</div>
        </div>
        <button
          type="button"
          class="px-2.5 py-1 rounded-lg bg-indigo-400 text-slate-950 font-bold text-xs cursor-pointer hover:bg-indigo-300 whitespace-nowrap"
          onclick={() => cookies++}
        >Sell a cookie</button>
      </div>
    </div>
  </div>
</div>
