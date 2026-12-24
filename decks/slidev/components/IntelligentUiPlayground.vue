<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'

const unit = ref<'C' | 'F'>('C')
const days = ref(3)
const cookies = ref(10)
const checked = ref<Record<string, boolean>>({})
const streamProgress = ref(100)
let timer: ReturnType<typeof setInterval> | null = null

const forecast = [
  { day: 'Mon', tkHi: 18, tkLo: 11, tkCond: 'Sunny', sfHi: 15, sfLo: 9, sfCond: 'Partly Cloudy' },
  { day: 'Tue', tkHi: 20, tkLo: 12, tkCond: 'Clear', sfHi: 14, sfLo: 9, sfCond: 'Foggy' },
  { day: 'Wed', tkHi: 17, tkLo: 10, tkCond: 'Light Rain', sfHi: 16, sfLo: 10, sfCond: 'Breezy' },
  { day: 'Thu', tkHi: 19, tkLo: 12, tkCond: 'Cloudy', sfHi: 17, sfLo: 11, sfCond: 'Sunny' },
  { day: 'Fri', tkHi: 21, tkLo: 13, tkCond: 'Sunny', sfHi: 16, sfLo: 10, sfCond: 'Partly Cloudy' },
]

const fmt = (c: number) => (unit.value === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)
const slice = computed(() => forecast.slice(0, days.value))

const diff = computed(() => {
  const tkAvg = slice.value.reduce((s, r) => s + r.tkHi, 0) / slice.value.length
  const sfAvg = slice.value.reduce((s, r) => s + r.sfHi, 0) / slice.value.length
  const dC = tkAvg - sfAvg
  return unit.value === 'C' ? `+${dC.toFixed(1)}°C` : `+${((dC * 9) / 5).toFixed(1)}°F`
})

const packing = computed(() => {
  const hasRain = slice.value.some((r) => r.tkCond.includes('Rain'))
  const hasFog = slice.value.some((r) => r.sfCond.includes('Fog') || r.sfCond.includes('Breezy'))
  return [
    { id: 'tops', label: `透气上衣 × ${days.value}`, hi: false },
    { id: 'layer', label: hasFog ? '防风薄外套（SF 海雾）' : '轻便针织衫', hi: hasFog },
    { id: 'rain', label: hasRain ? '折叠伞（东京周三小雨）' : '防晒墨镜', hi: hasRain },
    { id: 'shoes', label: days.value >= 4 ? '步行鞋 + 备用袜 × 4' : '轻量运动鞋', hi: false },
  ]
})

const sourceCode = `const [unit, setUnit] = useState('C');
const [days, setDays] = useState(3);
const [n, setN] = useState(10);

<Grid cols={2}>
  <Toggle options={['C', 'F']} value={unit} onChange={setUnit} />
  <Slider min={1} max={5} value={days} onChange={setDays} />
</Grid>
<Badge>Tokyo avg {diff} warmer</Badge>
<Checklist items={packing(days)} />
<Button onClick={() => setN(n + 1)}>Sell a cookie ({n})</Button>`

const visibleSource = computed(() => {
  const len = Math.max(12, Math.floor((sourceCode.length * streamProgress.value) / 100))
  return sourceCode.slice(0, len)
})

function replayStream() {
  if (timer) clearInterval(timer)
  streamProgress.value = 8
  timer = setInterval(() => {
    streamProgress.value += 6
    if (streamProgress.value >= 100) {
      streamProgress.value = 100
      if (timer) clearInterval(timer)
    }
  }, 85)
}

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="grid grid-cols-12 gap-4 text-left mt-1.5 tabular">
    <!-- Left: Incremental AST Compiler Stream -->
    <div class="col-span-5 bp-panel p-3.5 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-[10.5px] font-mono uppercase tracking-wider text-sky-300">
            MDX Stream · AST Patch
          </span>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-sky-500/15 border border-sky-400/40 text-sky-200 hover:bg-sky-500/25 cursor-pointer whitespace-nowrap"
            @click="replayStream"
          >
            <svg class="w-3 h-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <polygon points="4,3 13,8 4,13" />
            </svg>
            <span>{{ streamProgress < 100 ? `Compiling ${streamProgress}%` : 'Replay Stream' }}</span>
          </button>
        </div>
        <pre class="text-[10.5px] leading-relaxed bg-[#04070e] border border-slate-400/15 rounded-lg p-3 overflow-hidden text-slate-200 whitespace-pre-wrap m-0">{{ visibleSource }}<span v-if="streamProgress < 100" class="inline-block w-1.5 h-3 bg-sky-400 animate-pulse ml-0.5" /></pre>
      </div>
      <div class="mt-2.5">
        <div class="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
          <span>Incremental IR Patch</span>
          <span>{{ streamProgress }}% · 0 LLM Round-trip</span>
        </div>
        <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            class="h-full bg-sky-400 transition-all duration-100"
            :style="{ width: streamProgress + '%' }"
          />
        </div>
      </div>
    </div>

    <!-- Right: Simulated ChatGPT Native Assistant Bubble -->
    <div class="col-span-7 bp-panel-accent p-4">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-400/15">
        <div>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-sky-400" />
            <span class="text-sm font-bold text-white">Tokyo vs. San Francisco</span>
          </div>
          <div class="text-[11px] text-sky-300 font-mono mt-0.5">
            Tokyo avg {{ diff }} warmer · {{ days }}-day window
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="inline-flex rounded-lg bg-[#050811] border border-slate-400/25 p-0.5 text-xs font-mono">
            <button
              type="button"
              class="px-2.5 py-0.5 rounded-md cursor-pointer transition"
              :class="unit === 'C' ? 'bg-sky-400 text-slate-950 font-bold' : 'text-slate-300'"
              @click="unit = 'C'"
            >
              °C
            </button>
            <button
              type="button"
              class="px-2.5 py-0.5 rounded-md cursor-pointer transition"
              :class="unit === 'F' ? 'bg-sky-400 text-slate-950 font-bold' : 'text-slate-300'"
              @click="unit = 'F'"
            >
              °F
            </button>
          </div>
          <label class="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
            <span class="w-5 text-right">{{ days }}d</span>
            <input v-model.number="days" type="range" min="1" max="5" class="w-20 accent-sky-400" />
          </label>
        </div>
      </div>

      <table class="obs-table text-[11px] mb-2.5">
        <thead>
          <tr>
            <th>Day</th>
            <th>Tokyo</th>
            <th>San Francisco</th>
            <th>Hi Δ</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in slice" :key="r.day">
            <td class="font-mono text-slate-300">{{ r.day }}</td>
            <td>
              <span class="text-white font-semibold">{{ fmt(r.tkHi) }}</span> / {{ fmt(r.tkLo) }}
              <span class="text-slate-400">({{ r.tkCond }})</span>
            </td>
            <td>
              <span class="text-sky-300 font-semibold">{{ fmt(r.sfHi) }}</span> / {{ fmt(r.sfLo) }}
              <span class="text-slate-400">({{ r.sfCond }})</span>
            </td>
            <td class="font-mono text-emerald-300">
              +{{ unit === 'C' ? r.tkHi - r.sfHi : Math.round(((r.tkHi - r.sfHi) * 9) / 5) }}°{{ unit }}
            </td>
          </tr>
        </tbody>
      </table>

      <div class="grid grid-cols-12 gap-2.5 items-center">
        <div class="col-span-7 flex flex-wrap gap-1.5">
          <button
            v-for="item in packing"
            :key="item.id"
            type="button"
            class="inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[10px] cursor-pointer transition"
            :class="
              checked[item.id]
                ? 'bg-emerald-500/18 border-emerald-400/50 text-emerald-200 line-through'
                : item.hi
                  ? 'bg-sky-500/14 border-sky-400/40 text-sky-100'
                  : 'bg-white/[0.04] border-slate-400/20 text-slate-200'
            "
            @click="checked[item.id] = !checked[item.id]"
          >
            <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
              <path v-if="checked[item.id]" d="M4.5 7.2L6.3 9L9.6 5.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
            <span>{{ item.label }}</span>
          </button>
        </div>
        <div class="col-span-5 rounded-lg bg-[#050811] border border-slate-400/22 px-2.5 py-2 flex items-center justify-between gap-2">
          <div class="text-[10px] font-mono leading-tight whitespace-nowrap">
            <div class="text-slate-400">Cookies</div>
            <div class="text-white font-bold text-xs">${{ cookies * 2 }}</div>
          </div>
          <button
            type="button"
            class="px-2.5 py-1 rounded-md bg-sky-400 text-slate-950 font-bold text-[10.5px] hover:bg-sky-300 cursor-pointer whitespace-nowrap"
            @click="cookies++"
          >
            Sell ({{ cookies }})
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
