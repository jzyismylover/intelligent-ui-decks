<script lang="ts">
  import { onDestroy } from 'svelte'

  let unit = $state<'C' | 'F'>('C')
  let days = $state(3)
  let cookies = $state(10)
  let checked = $state<Record<string, boolean>>({})
  let progress = $state(100)
  let timer: ReturnType<typeof setInterval> | null = null

  const forecast = [
    { day: 'Mon', tkHi: 18, tkLo: 11, tkCond: 'Sunny', sfHi: 15, sfLo: 9, sfCond: 'Partly Cloudy' },
    { day: 'Tue', tkHi: 20, tkLo: 12, tkCond: 'Clear', sfHi: 14, sfLo: 9, sfCond: 'Foggy' },
    { day: 'Wed', tkHi: 17, tkLo: 10, tkCond: 'Light Rain', sfHi: 16, sfLo: 10, sfCond: 'Breezy' },
    { day: 'Thu', tkHi: 19, tkLo: 12, tkCond: 'Cloudy', sfHi: 17, sfLo: 11, sfCond: 'Sunny' },
    { day: 'Fri', tkHi: 21, tkLo: 13, tkCond: 'Sunny', sfHi: 16, sfLo: 10, sfCond: 'Partly Cloudy' },
  ]

  const fmt = (c: number) => (unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)
  const slice = $derived(forecast.slice(0, days))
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
      { id: 'umbrella', text: rain ? '折叠伞（东京周三小雨）' : '太阳镜', hi: rain },
      { id: 'shoes', text: days >= 4 ? '步行鞋 + 备用袜 × 4' : '轻量运动鞋', hi: false },
    ]
  })

  const snippet = `const [unit, setUnit] = useState('C');
const [days, setDays] = useState(3);
const [n, setN] = useState(10);

<Grid cols={2}>
  <Toggle options={['C','F']} value={unit} />
  <Slider min={1} max={5} value={days} />
</Grid>
<Badge>Tokyo avg {diff} warmer</Badge>
<Checklist items={packing(days)} />
<Button onClick={() => setN(n+1)}>Sell ({n})</Button>`

  const visible = $derived(snippet.slice(0, Math.max(10, Math.floor((snippet.length * progress) / 100))))

  function replay() {
    if (timer) clearInterval(timer)
    progress = 8
    timer = setInterval(() => {
      progress += 7
      if (progress >= 100) {
        progress = 100
        if (timer) clearInterval(timer)
      }
    }, 85)
  }

  onDestroy(() => {
    if (timer) clearInterval(timer)
  })
</script>

<div class="grid grid-cols-12 gap-4 mt-2.5 text-left tabular">
  <div class="col-span-5 kinetic-card p-4 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-2">
        <span class="mono text-[11px] text-indigo-300 uppercase tracking-wider">Streaming Source</span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 mono text-[11px] px-2.5 py-1 rounded-md bg-indigo-500/20 border border-indigo-400/50 text-indigo-100 hover:bg-indigo-500/35 cursor-pointer whitespace-nowrap"
          onclick={replay}
        >
          <svg class="w-3 h-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <polygon points="4,3 13,8 4,13" />
          </svg>
          <span>{progress < 100 ? `Compiling ${progress}%` : 'Replay Stream'}</span>
        </button>
      </div>
      <pre class="mono text-[11px] leading-relaxed bg-[#050712] border border-indigo-200/12 rounded-lg p-3 text-indigo-100 whitespace-pre-wrap m-0">{visible}{#if progress < 100}<span class="inline-block w-1.5 h-3 bg-indigo-400 ml-0.5 animate-pulse"></span>{/if}</pre>
    </div>
    <div class="mt-3">
      <div class="flex justify-between mono text-[10px] text-slate-400 mb-1">
        <span>Svelte 5 Runes Sandbox</span>
        <span>{progress}% · 0 LLM Calls</span>
      </div>
      <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          class="h-full bg-indigo-400 transition-all duration-100"
          style={`width:${progress}%`}
        ></div>
      </div>
    </div>
  </div>

  <div class="col-span-7 kinetic-card-accent p-4">
    <div class="flex items-center justify-between pb-2.5 mb-2.5 border-b border-indigo-200/14">
      <div>
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-indigo-400"></span>
          <span class="text-base font-bold text-white">Tokyo vs. San Francisco</span>
        </div>
        <div class="mono text-xs text-indigo-200 mt-0.5">Tokyo avg {avgDiff} warmer · {days} days</div>
      </div>
      <div class="flex items-center gap-3">
        <div class="inline-flex rounded-lg bg-[#050712] border border-indigo-200/20 p-0.5 mono text-xs">
          <button
            type="button"
            class={`px-2.5 py-0.5 rounded cursor-pointer ${unit === 'C' ? 'bg-indigo-400 text-slate-950 font-bold' : 'text-slate-300'}`}
            onclick={() => (unit = 'C')}
          >°C</button>
          <button
            type="button"
            class={`px-2.5 py-0.5 rounded cursor-pointer ${unit === 'F' ? 'bg-indigo-400 text-slate-950 font-bold' : 'text-slate-300'}`}
            onclick={() => (unit = 'F')}
          >°F</button>
        </div>
        <label class="flex items-center gap-1.5 mono text-xs text-slate-300">
          <span class="w-5 text-right">{days}d</span>
          <input type="range" min="1" max="5" bind:value={days} class="w-20 accent-indigo-400" />
        </label>
      </div>
    </div>

    <table class="w-full text-xs border-collapse mb-3">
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

    <div class="grid grid-cols-12 gap-3 items-center">
      <div class="col-span-8 flex flex-wrap gap-1.5">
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
      <div class="col-span-4 rounded-xl bg-[#050712] border border-indigo-300/25 p-2.5 flex items-center justify-between">
        <div>
          <div class="mono text-[10px] text-slate-400">Cookie Stand</div>
          <div class="mono text-sm font-bold text-white">${cookies * 2}</div>
        </div>
        <button
          type="button"
          class="px-2.5 py-1 rounded-lg bg-indigo-400 text-slate-950 font-bold text-xs cursor-pointer hover:bg-indigo-300 whitespace-nowrap"
          onclick={() => cookies++}
        >Sell ({cookies})</button>
      </div>
    </div>
  </div>
</div>
