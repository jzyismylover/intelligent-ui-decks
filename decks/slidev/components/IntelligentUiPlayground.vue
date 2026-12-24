<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'

type StreamStage = 1 | 2 | 3

const unit = ref<'C' | 'F'>('C')
const days = ref(3)
const cookies = ref(10)
const checked = ref<Record<string, boolean>>({})

const stage = ref<StreamStage>(3)
const isStreaming = ref(false)
const preservedFromStage = ref<StreamStage | null>(null)
const timers: ReturnType<typeof setTimeout>[] = []

const forecast = [
  { day: 'Mon', tkHi: 18, tkLo: 11, tkCond: 'Sunny', sfHi: 15, sfLo: 9, sfCond: 'Partly Cloudy' },
  { day: 'Tue', tkHi: 20, tkLo: 12, tkCond: 'Clear', sfHi: 14, sfLo: 9, sfCond: 'Foggy' },
  { day: 'Wed', tkHi: 17, tkLo: 10, tkCond: 'Light Rain', sfHi: 16, sfLo: 10, sfCond: 'Breezy' },
  { day: 'Thu', tkHi: 19, tkLo: 12, tkCond: 'Cloudy', sfHi: 17, sfLo: 11, sfCond: 'Sunny' },
  { day: 'Fri', tkHi: 21, tkLo: 13, tkCond: 'Sunny', sfHi: 16, sfLo: 10, sfCond: 'Partly Cloudy' },
]

const fmt = (c: number) => (unit.value === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)
const slice = computed(() => forecast.slice(0, days.value))
const progressPct = computed(() => (stage.value === 1 ? 33 : stage.value === 2 ? 67 : 100))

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
    { id: 'rain', label: hasRain ? '折叠伞（东京周三小雨）' : '防晒墨镜（无雨）', hi: hasRain },
    { id: 'shoes', label: days.value >= 4 ? '步行鞋 + 备用袜' : '轻量运动鞋', hi: false },
  ]
})

const sourceChunks = [
  `// Chunk #1 · Header & State Slots\nconst [unit, setUnit] = useState('C');\nconst [days, setDays] = useState(3);\n<SummaryCard avgDelta={diff} />`,
  `\n\n// Chunk #2 · Streamable Forecast Table\n<Table rows={forecast.slice(0, days)} />\n<Checklist status="pending" /> // Skeleton`,
  `\n\n// Chunk #3 · Checklist & Cookie Widget\n<Checklist items={packing(days)} />\n<Button onClick={() => setN(n + 1)}>Sell a cookie</Button>`,
]

const visibleSource = computed(() => sourceChunks.slice(0, stage.value).join(''))

const preservationLabel = computed(() => {
  if (preservedFromStage.value === null) return ''
  return `State Preserved · Chunk #${preservedFromStage.value} → #${stage.value}`
})

function clearTimers() {
  while (timers.length > 0) {
    const id = timers.pop()
    if (id !== undefined) clearTimeout(id)
  }
}

function recordMidStreamEdit() {
  if (isStreaming.value && stage.value < 3 && preservedFromStage.value === null) {
    preservedFromStage.value = stage.value
  }
}

function setUnit(next: 'C' | 'F') {
  recordMidStreamEdit()
  unit.value = next
}

function onDaysInput() {
  recordMidStreamEdit()
}

function replayStreaming() {
  clearTimers()
  preservedFromStage.value = null
  isStreaming.value = true
  stage.value = 1

  timers.push(
    setTimeout(() => {
      stage.value = 2
    }, 1500),
  )
  timers.push(
    setTimeout(() => {
      stage.value = 3
      isStreaming.value = false
    }, 3300),
  )
}

onUnmounted(clearTimers)
</script>

<template>
  <div class="grid grid-cols-12 gap-3.5 text-left mt-1.5 tabular">
    <!-- Left: 3-Stage Streaming Compiler Log -->
    <div class="col-span-5 bp-panel p-3.5 flex flex-col justify-between gap-2">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-[10px] font-mono uppercase tracking-wider text-sky-300">
            Streaming · Chunk #{{ stage }}/3
          </span>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-mono bg-sky-500/15 border border-sky-400/45 text-sky-200 hover:bg-sky-500/25 cursor-pointer whitespace-nowrap"
            @click="replayStreaming"
          >
            <svg class="w-3 h-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <polygon points="4,3 13,8 4,13" />
            </svg>
            <span>{{ isStreaming ? `Streaming ${stage}/3...` : 'Replay Streaming' }}</span>
          </button>
        </div>

        <pre class="text-[10px] leading-[1.48] bg-[#04070e] border border-slate-400/15 rounded-lg p-2.5 overflow-hidden text-slate-200 whitespace-pre-wrap m-0 h-[176px]">{{ visibleSource }}<span v-if="isStreaming" class="inline-block w-1.5 h-3 bg-sky-400 animate-pulse ml-0.5 align-middle" /></pre>
      </div>

      <!-- Stage pills -->
      <div class="grid grid-cols-3 gap-1.5 text-[9.5px] font-mono">
        <div
          class="rounded px-1.5 py-1 border text-center"
          :class="stage >= 1 ? 'border-sky-400/50 bg-sky-500/12 text-sky-200' : 'border-slate-400/15 text-slate-500'"
        >
          #1 KPI Header
        </div>
        <div
          class="rounded px-1.5 py-1 border text-center"
          :class="stage >= 2 ? 'border-sky-400/50 bg-sky-500/12 text-sky-200' : 'border-slate-400/15 text-slate-500'"
        >
          #2 Table+Skel
        </div>
        <div
          class="rounded px-1.5 py-1 border text-center"
          :class="stage >= 3 ? 'border-emerald-400/50 bg-emerald-500/14 text-emerald-200' : 'border-slate-400/15 text-slate-500'"
        >
          #3 Checklist
        </div>
      </div>

      <div class="space-y-1">
        <div class="flex justify-between text-[9.5px] font-mono text-slate-400">
          <span>流式没走完时点 °F 或拖滑块试试</span>
          <span class="text-sky-300">{{ progressPct }}%</span>
        </div>
        <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div class="h-full bg-sky-400 transition-all duration-300" :style="{ width: progressPct + '%' }" />
        </div>
      </div>
    </div>

    <!-- Right: Simulated ChatGPT Native Micro-App -->
    <div class="col-span-7 bp-panel-accent p-3.5 flex flex-col justify-between gap-2.5">
      <!-- Stage 1: Header & KPI Summary -->
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-400/15">
        <div>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-sky-400" />
            <span class="text-sm font-bold text-white">Tokyo vs. San Francisco</span>
            <span
              v-if="preservationLabel"
              class="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/16 px-2 py-0.5 text-[9.5px] font-mono text-emerald-200 whitespace-nowrap"
            >
              <svg class="w-2.5 h-2.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7.2L5.5 10.2L11.5 3.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ preservationLabel }}</span>
            </span>
          </div>
          <div class="text-[10.5px] text-sky-300 font-mono mt-0.5">
            Tokyo avg {{ diff }} warmer · {{ days }}-day window · 0 LLM RTT
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <div class="inline-flex rounded-lg bg-[#050811] border border-slate-400/25 p-0.5 text-[11px] font-mono">
            <button
              type="button"
              class="px-2 py-0.5 rounded-md cursor-pointer transition"
              :class="unit === 'C' ? 'bg-sky-400 text-slate-950 font-bold' : 'text-slate-300'"
              @click="setUnit('C')"
            >
              °C
            </button>
            <button
              type="button"
              class="px-2 py-0.5 rounded-md cursor-pointer transition"
              :class="unit === 'F' ? 'bg-sky-400 text-slate-950 font-bold' : 'text-slate-300'"
              @click="setUnit('F')"
            >
              °F
            </button>
          </div>
          <label class="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-300">
            <span class="w-5 text-right">{{ days }}d</span>
            <input v-model.number="days" type="range" min="1" max="5" class="w-16 accent-sky-400" @input="onDaysInput" />
          </label>
        </div>
      </div>

      <!-- Stage 2: Forecast Table (Skeleton in Stage 1) -->
      <div class="min-h-[126px]">
        <table v-if="stage >= 2" class="obs-table text-[10.5px]">
          <thead>
            <tr>
              <th>Day</th>
              <th>Tokyo</th>
              <th>San Francisco</th>
              <th class="!text-right">Hi Δ</th>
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
              <td class="font-mono text-emerald-300 text-right">
                +{{ unit === 'C' ? r.tkHi - r.sfHi : Math.round(((r.tkHi - r.sfHi) * 9) / 5) }}°{{ unit }}
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else class="rounded-lg border border-slate-400/18 bg-[#060b16] p-2.5 space-y-2 h-[126px] flex flex-col justify-center">
          <div class="text-[9.5px] font-mono text-slate-400">Streaming Skeleton · Forecast Table (Locked Height)</div>
          <div class="h-3.5 rounded obs-skel w-full" />
          <div class="h-3.5 rounded obs-skel w-11/12" />
          <div class="h-3.5 rounded obs-skel w-10/12" />
        </div>
      </div>

      <!-- Stage 3: Checklist (Skeleton in Stage 1-2) + Cookie Stand -->
      <div class="grid grid-cols-12 gap-2.5 items-center pt-1">
        <div class="col-span-7 min-h-[56px] flex items-center">
          <div v-if="stage >= 3" class="flex flex-wrap gap-1.5">
            <button
              v-for="item in packing"
              :key="item.id"
              type="button"
              class="inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[9.5px] cursor-pointer transition"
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
          <div v-else class="w-full h-[56px] rounded-lg border border-amber-400/32 bg-amber-500/[0.06] px-2.5 py-2 flex flex-col justify-between">
            <div class="flex items-center justify-between text-[9px] font-mono text-amber-200">
              <span>Packing Checklist · Skeleton Placeholder</span>
              <span>CLS = 0</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="h-4 rounded obs-skel" />
              <div class="h-4 rounded obs-skel" />
            </div>
          </div>
        </div>

        <div class="col-span-5 rounded-lg bg-[#050811] border border-slate-400/22 px-2.5 py-2 flex items-center justify-between gap-2 h-[56px]">
          <div class="text-[10px] font-mono leading-tight whitespace-nowrap">
            <div class="text-slate-400">Cookie Stand</div>
            <div class="text-white font-bold text-xs">${{ cookies * 2 }} · {{ cookies }} sold</div>
          </div>
          <button
            type="button"
            class="px-2.5 py-1 rounded-md bg-sky-400 text-slate-950 font-bold text-[10px] hover:bg-sky-300 cursor-pointer whitespace-nowrap"
            @click="cookies++"
          >
            Sell a cookie
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
