<script lang="ts">
  interface DayRow {
    day: string
    tk: number
    sf: number
    note: string
  }

  const allRows: DayRow[] = [
    { day: 'Mon', tk: 18, sf: 15, note: '晴 / 多云' },
    { day: 'Tue', tk: 20, sf: 14, note: '晴 / 雾' },
    { day: 'Wed', tk: 17, sf: 16, note: '小雨 / 微风' },
    { day: 'Thu', tk: 19, sf: 17, note: '阴 / 晴' },
    { day: 'Fri', tk: 21, sf: 16, note: '晴 / 多云' },
  ]

  let chunk = $state(1)
  let userUnit = $state<'C' | 'F'>('C')
  let userDays = $state(3)
  let naiveUnit = $state<'C' | 'F'>('C')
  let naiveDays = $state(3)
  let naiveLost = $state(false)
  let stableKept = $state(false)

  const formatTemp = (c: number, u: 'C' | 'F') =>
    u === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`

  const visibleCount = $derived(chunk === 1 ? 3 : 5)
  const naiveRows = $derived(allRows.slice(0, Math.min(naiveDays, visibleCount)))
  const stableRows = $derived(allRows.slice(0, Math.min(userDays, visibleCount)))

  function toggleUnit(next: 'C' | 'F') {
    userUnit = next
    naiveUnit = next
    naiveLost = false
    stableKept = false
  }

  function changeDays(event: Event) {
    const target = event.currentTarget as HTMLInputElement
    const next = Number(target.value)
    userDays = next
    naiveDays = next
    naiveLost = false
    stableKept = false
  }

  function triggerNewChunk() {
    chunk = chunk === 1 ? 2 : 3
    naiveLost = naiveUnit !== 'C' || naiveDays !== 3
    naiveUnit = 'C'
    naiveDays = 3
    stableKept = true
  }

  function resetDemo() {
    chunk = 1
    userUnit = 'C'
    userDays = 3
    naiveUnit = 'C'
    naiveDays = 3
    naiveLost = false
    stableKept = false
  }
</script>

<div class="space-y-3 tabular">
  <div class="kinetic-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-3">
      <span class="mono text-[11px] text-slate-400">先操作：</span>
      <div class="inline-flex rounded-lg bg-[#050712] border border-indigo-200/20 p-0.5 mono text-xs">
        <button
          type="button"
          class={`px-2.5 py-0.5 rounded cursor-pointer ${userUnit === 'C' ? 'bg-indigo-400 text-slate-950 font-bold' : 'text-slate-300'}`}
          onclick={() => toggleUnit('C')}
        >°C</button>
        <button
          type="button"
          class={`px-2.5 py-0.5 rounded cursor-pointer ${userUnit === 'F' ? 'bg-indigo-400 text-slate-950 font-bold' : 'text-slate-300'}`}
          onclick={() => toggleUnit('F')}
        >°F</button>
      </div>
      <label class="flex items-center gap-2 mono text-xs text-slate-300">
        <span>行程 {userDays} 天</span>
        <input type="range" min="1" max="5" value={userDays} oninput={changeDays} class="w-24 accent-indigo-400" />
      </label>
    </div>
    <div class="flex items-center gap-2">
      <span class="mono text-[11px] text-indigo-300">Chunk #{chunk}</span>
      <button
        type="button"
        class="px-3 py-1 rounded-lg bg-indigo-500/25 border border-indigo-400/60 text-indigo-100 text-xs font-semibold hover:bg-indigo-500/40 cursor-pointer whitespace-nowrap"
        onclick={triggerNewChunk}
      >模拟新 Chunk 到达（触发重编译）</button>
      <button
        type="button"
        class="px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-slate-300 text-xs hover:border-slate-400 cursor-pointer"
        onclick={resetDemo}
      >重置</button>
    </div>
  </div>

  <div class="grid grid-cols-2 gap-4">
    <div class="kinetic-card p-4 border-rose-400/40">
      <div class="flex items-center justify-between gap-2 mb-2.5">
        <div>
          <div class="mono text-[10px] text-rose-300">NAIVE REMOUNT</div>
          <div class="text-sm font-bold text-white">左：朴素重建（整树重挂载）</div>
        </div>
        {#if naiveLost}
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-rose-500/18 text-rose-200 border border-rose-400/45 whitespace-nowrap">
            <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
              <path d="M5 5L9 9M9 5L5 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
            </svg>
            状态丢失！被 useState('C') 重置
          </span>
        {:else}
          <span class="mono text-[10.5px] px-2 py-0.5 rounded-full bg-white/6 text-slate-300">当前: {naiveUnit} · {naiveDays}d</span>
        {/if}
      </div>
      <div class="mono text-[10.5px] text-slate-400 bg-[#050712] rounded-lg px-2.5 py-1.5 mb-2 border border-white/8">
        新 Chunk 到达 -&gt; key 变化 -&gt; 销毁旧树 -&gt; 重新初始化 useState('C')
      </div>
      <div class="space-y-1.5 min-h-[146px]">
        {#each naiveRows as r (r.day)}
          <div class="flex items-center justify-between text-xs px-2.5 py-1.5 rounded bg-white/[0.04] border border-white/6">
            <span class="mono text-slate-300">{r.day}</span>
            <span class="text-white font-semibold">东京 {formatTemp(r.tk, naiveUnit)}</span>
            <span class="text-slate-300">旧金山 {formatTemp(r.sf, naiveUnit)}</span>
            <span class="text-slate-400 text-[11px]">{r.note}</span>
          </div>
        {/each}
      </div>
    </div>

    <div class="kinetic-card-accent p-4">
      <div class="flex items-center justify-between gap-2 mb-2.5">
        <div>
          <div class="mono text-[10px] text-emerald-300">STABLE HOOK / KEY IDENTITY</div>
          <div class="text-sm font-bold text-white">右：OpenAI 做法（按 Key 合并槽位）</div>
        </div>
        {#if stableKept}
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-emerald-500/18 text-emerald-200 border border-emerald-400/45 whitespace-nowrap">
            <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
              <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
            状态保留 · 仅合入新节点
          </span>
        {:else}
          <span class="mono text-[10.5px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-100">当前: {userUnit} · {userDays}d</span>
        {/if}
      </div>
      <div class="mono text-[10.5px] text-indigo-100 bg-[#050712] rounded-lg px-2.5 py-1.5 mb-2 border border-indigo-300/25">
        新 Chunk 到达 -&gt; 复用 slot[unit='{userUnit}'] · 仅挂载新增节点
      </div>
      <div class="space-y-1.5 min-h-[146px]">
        {#each stableRows as r, idx (r.day)}
          <div class={`flex items-center justify-between text-xs px-2.5 py-1.5 rounded border ${
            chunk > 1 && idx >= 3
              ? 'bg-emerald-500/14 border-emerald-400/40'
              : 'bg-white/[0.05] border-white/10'
          }`}>
            <span class="mono text-indigo-200">{r.day}</span>
            <span class="text-white font-semibold">东京 {formatTemp(r.tk, userUnit)}</span>
            <span class="text-indigo-200">旧金山 {formatTemp(r.sf, userUnit)}</span>
            <span class="text-slate-300 text-[11px]">{chunk > 1 && idx >= 3 ? '新增行' : r.note}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>

  <div class="grid grid-cols-3 gap-3 text-xs">
    <div class="kinetic-card px-3.5 py-2.5">
      <strong class="text-indigo-300">1. 身份标识别乱变</strong>
      <p class="text-slate-300 m-0 mt-0.5">给组件和 Hook 分配稳定 ID，不让新 chunk 破坏槽位映射。</p>
    </div>
    <div class="kinetic-card px-3.5 py-2.5">
      <strong class="text-indigo-300">2. 只添新的、不动旧的</strong>
      <p class="text-slate-300 m-0 mt-0.5">按 Key 合并增量补丁，已经点过的 °F 和天数原封不动。</p>
    </div>
    <div class="kinetic-card px-3.5 py-2.5">
      <strong class="text-emerald-300">3. 边吐字也能边操作</strong>
      <p class="text-slate-300 m-0 mt-0.5">不用干等 100% 输出完，前半段刚出来就能放心点。</p>
    </div>
  </div>
</div>
