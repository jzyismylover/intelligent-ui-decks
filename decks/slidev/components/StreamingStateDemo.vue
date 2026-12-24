<script setup lang="ts">
import { ref, computed } from 'vue'

const chunk = ref(1)
const naiveUnit = ref<'C' | 'F'>('C')
const naiveDays = ref(3)
const naiveResetFlash = ref(false)

const stableUnit = ref<'C' | 'F'>('C')
const stableDays = ref(3)
const preservedHit = ref(false)

const forecast = [
  { day: 'Mon', tkHi: 18, sfHi: 15, addedAt: 1 },
  { day: 'Tue', tkHi: 20, sfHi: 14, addedAt: 1 },
  { day: 'Wed', tkHi: 17, sfHi: 16, addedAt: 1 },
  { day: 'Thu', tkHi: 19, sfHi: 17, addedAt: 2 },
  { day: 'Fri', tkHi: 21, sfHi: 16, addedAt: 3 },
]

const fmt = (c: number, unit: 'C' | 'F') => (unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`)

const availableRows = computed(() => forecast.filter((row) => row.addedAt <= chunk.value))
const naiveVisible = computed(() => availableRows.value.slice(0, naiveDays.value))
const stableVisible = computed(() => availableRows.value.slice(0, stableDays.value))

function pickUnit(next: 'C' | 'F') {
  naiveUnit.value = next
  stableUnit.value = next
  naiveResetFlash.value = false
}

function syncDays(val: number) {
  naiveDays.value = val
  stableDays.value = val
  naiveResetFlash.value = false
}

function pushNextChunk() {
  if (chunk.value < 3) {
    chunk.value += 1
  } else {
    chunk.value = 1
  }
  const hadCustom = stableUnit.value !== 'C' || stableDays.value !== 3
  naiveUnit.value = 'C'
  naiveDays.value = 3
  naiveResetFlash.value = true
  preservedHit.value = hadCustom
}

function resetDemo() {
  chunk.value = 1
  naiveUnit.value = 'C'
  naiveDays.value = 3
  stableUnit.value = 'C'
  stableDays.value = 3
  naiveResetFlash.value = false
  preservedHit.value = false
}
</script>

<template>
  <div class="flex flex-col gap-2.5 text-left tabular">
    <!-- Top Interactive Control Bar -->
    <div class="bp-panel px-3.5 py-2 flex flex-wrap items-center justify-between gap-2.5">
      <div class="flex items-center gap-3">
        <div class="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
          <span>单位</span>
          <div class="inline-flex rounded-md bg-[#050811] border border-slate-400/25 p-0.5">
            <button
              type="button"
              class="px-2 py-0.5 rounded cursor-pointer transition text-[11px]"
              :class="stableUnit === 'C' ? 'bg-sky-400 text-slate-950 font-bold' : 'text-slate-300'"
              @click="pickUnit('C')"
            >
              °C
            </button>
            <button
              type="button"
              class="px-2 py-0.5 rounded cursor-pointer transition text-[11px]"
              :class="stableUnit === 'F' ? 'bg-sky-400 text-slate-950 font-bold' : 'text-slate-300'"
              @click="pickUnit('F')"
            >
              °F
            </button>
          </div>
        </div>
        <label class="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
          <span>天数 {{ stableDays }}d</span>
          <input
            type="range"
            min="1"
            max="5"
            :value="stableDays"
            class="w-20 accent-sky-400"
            @input="syncDays(Number(($event.target as HTMLInputElement).value))"
          />
        </label>
        <span class="bp-chip text-[10px]">Chunk #{{ chunk }}/3</span>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-500/18 border border-sky-400/50 text-sky-100 text-[11px] font-mono font-semibold hover:bg-sky-500/28 cursor-pointer whitespace-nowrap"
          @click="pushNextChunk"
        >
          <svg class="w-3 h-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>模拟新 Chunk 到达（触发重编译）</span>
        </button>
        <button
          type="button"
          class="px-2 py-1 rounded-md border border-slate-400/25 bg-[#050811] text-[10.5px] font-mono text-slate-300 hover:border-slate-300/45 cursor-pointer"
          @click="resetDemo"
        >
          重置
        </button>
      </div>
    </div>

    <!-- Side-by-side Live Contrast -->
    <div class="grid grid-cols-2 gap-3.5">
      <!-- Left: Naive Full Remount -->
      <div class="bp-panel p-3.5 border-rose-400/35 flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <div class="text-sm font-bold text-white">朴素重建（整树重挂）</div>
          <span v-if="naiveResetFlash" class="bp-badge-no text-[10px]">
            <svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 3l6 6M9 3L3 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            状态丢失！被 useState('C') 重置
          </span>
          <span v-else class="bp-chip text-[10px]">无稳定 Key</span>
        </div>

        <div class="text-[10.5px] font-mono text-rose-200/90 bg-rose-500/8 border border-rose-400/20 rounded-md px-2.5 py-1.5">
          当前显示：<strong>{{ naiveUnit }}</strong> · {{ naiveDays }} 天 · 每次新 chunk 重跑默认值
        </div>

        <table class="obs-table text-[11px]">
          <thead>
            <tr><th>Day</th><th class="!text-right">Tokyo</th><th class="!text-right">SF</th><th class="!text-right">状态</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in naiveVisible" :key="'n-' + r.day">
              <td class="font-mono text-slate-300">{{ r.day }}</td>
              <td class="text-right font-mono">{{ fmt(r.tkHi, naiveUnit) }}</td>
              <td class="text-right font-mono text-slate-300">{{ fmt(r.sfHi, naiveUnit) }}</td>
              <td class="text-right text-[10px] font-mono" :class="r.addedAt > 1 ? 'text-rose-300' : 'text-slate-400'">
                {{ r.addedAt > 1 ? '新到达(整树重建)' : '被重置' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Right: OpenAI Stable Component/Hook Identity -->
      <div class="bp-panel-accent p-3.5 border-emerald-400/40 flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <div class="text-sm font-bold text-white">OpenAI 做法（稳定 ID 合并）</div>
          <span v-if="preservedHit || chunk > 1" class="bp-badge-ok text-[10px]">
            <svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            状态保留 · 仅合入新节点
          </span>
          <span v-else class="bp-chip text-[10px]">Keyed State Slot</span>
        </div>

        <div class="text-[10.5px] font-mono text-emerald-200 bg-emerald-500/10 border border-emerald-400/25 rounded-md px-2.5 py-1.5">
          当前显示：<strong>{{ stableUnit }}</strong> · {{ stableDays }} 天 · Hook 槽位原地保留
        </div>

        <table class="obs-table text-[11px]">
          <thead>
            <tr><th>Day</th><th class="!text-right">Tokyo</th><th class="!text-right">SF</th><th class="!text-right">节点动作</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in stableVisible" :key="'s-' + r.day">
              <td class="font-mono text-slate-200">{{ r.day }}</td>
              <td class="text-right font-mono text-white">{{ fmt(r.tkHi, stableUnit) }}</td>
              <td class="text-right font-mono text-sky-300">{{ fmt(r.sfHi, stableUnit) }}</td>
              <td class="text-right text-[10px] font-mono" :class="r.addedAt > 1 ? 'text-emerald-300' : 'text-slate-400'">
                {{ r.addedAt > 1 ? '+仅初始化新行' : '槽位复用' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Bottom 3 Concise Takeaways -->
    <div class="grid grid-cols-3 gap-2.5 text-[11px]">
      <div class="bp-panel px-3 py-2">
        <strong class="text-sky-300 font-mono text-[10px] block mb-0.5">01 · 身份不变</strong>
        <span class="text-slate-300">给每个组件和 Hook 分配稳定 ID，不靠脆弱的数组下标。</span>
      </div>
      <div class="bp-panel px-3 py-2">
        <strong class="text-emerald-300 font-mono text-[10px] block mb-0.5">02 · 按 Key 合并</strong>
        <span class="text-slate-300">新 chunk 到达时复用旧状态槽位，只给新节点跑初始值。</span>
      </div>
      <div class="bp-panel px-3 py-2">
        <strong class="text-slate-200 font-mono text-[10px] block mb-0.5">03 · 先试再看</strong>
        <span class="text-slate-300">先点 °F，再点「模拟新 Chunk 到达」，对比两边是否跳回 °C。</span>
      </div>
    </div>
  </div>
</template>
