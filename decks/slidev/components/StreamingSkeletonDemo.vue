<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'

type DemoStep = 0 | 1 | 2 | 3

const step = ref<DemoStep>(1)
const playing = ref(false)
const checked = ref<Record<string, boolean>>({ umbrella: false, jacket: false, tops: true })
let playTimer: ReturnType<typeof setTimeout> | null = null

const steps = [
  { id: 0 as DemoStep, pct: '25%', label: '文本先到', desc: '标题与结论先落位' },
  { id: 1 as DemoStep, pct: '55%', label: '骨架锁高占位', desc: '132px · CLS 0' },
  { id: 2 as DemoStep, pct: '100%', label: '闭合平滑替换', desc: '原地挂载不乱跳' },
  { id: 3 as DemoStep, pct: 'ERR', label: '异常兜底', desc: '局部退回纯文本' },
]

const streamSnippets: Record<DemoStep, string> = {
  0: `## Tokyo vs. SF 5-Day\n东京整体更暖（平均高 +3.4°C）。\n\n<Checklist items={[`,
  1: `## Tokyo vs. SF 5-Day\n东京整体更暖（平均高 +3.4°C）。\n\n<Checklist items={[\n  { id: "umbrella", ... // 尚未闭合`,
  2: `## Tokyo vs. SF 5-Day\n东京整体更暖（平均高 +3.4°C）。\n\n<Checklist items={[\n  "折叠伞（周三小雨）",\n  "防风薄外套（SF 海雾）",\n  "透气上衣 × 5"\n]} />`,
  3: `## Tokyo vs. SF 5-Day\n东京整体更暖（平均高 +3.4°C）。\n\n<RawScript>alert(1)</RawScript>\n// 白名单拒绝 + Error Boundary 捕获`,
}

const checklistItems = [
  { id: 'umbrella', label: '折叠伞（东京周三小雨）' },
  { id: 'jacket', label: '防风薄外套（旧金山海雾）' },
  { id: 'tops', label: '透气上衣 × 5' },
]

const statusTag = computed(() => {
  if (step.value === 0) return { text: 'Half-Open AST · 解析中', cls: 'bp-chip' }
  if (step.value === 1) return { text: 'Skeleton 锁高 132px · CLS 0', cls: 'bp-chip border-amber-400/45 text-amber-200' }
  if (step.value === 2) return { text: '原地替换 · 高度变化 0px', cls: 'bp-badge-ok' }
  return { text: 'Error Boundary · 局部降级', cls: 'bp-badge-no' }
})

function stopPlay() {
  if (playTimer !== null) {
    clearTimeout(playTimer)
    playTimer = null
  }
  playing.value = false
}

function selectStep(next: DemoStep) {
  stopPlay()
  step.value = next
}

function toggleAutoPlay() {
  if (playing.value) {
    stopPlay()
    return
  }
  playing.value = true
  step.value = 0
  const advance = () => {
    if (step.value < 3) {
      step.value = (step.value + 1) as DemoStep
      playTimer = setTimeout(advance, 1700)
    } else {
      playing.value = false
      playTimer = null
    }
  }
  playTimer = setTimeout(advance, 1700)
}

onUnmounted(stopPlay)
</script>

<template>
  <div class="flex flex-col gap-3 text-left tabular">
    <!-- 4-Step Selector Bar -->
    <div class="flex items-center justify-between gap-2.5">
      <div class="grid grid-cols-4 gap-2 flex-1">
        <button
          v-for="s in steps"
          :key="s.id"
          type="button"
          class="rounded-lg border px-2.5 py-2 text-left transition cursor-pointer"
          :class="
            step === s.id
              ? s.id === 3
                ? 'border-rose-400/60 bg-rose-500/12 text-rose-100'
                : s.id === 2
                  ? 'border-emerald-400/60 bg-emerald-500/12 text-emerald-100'
                  : 'border-sky-400/60 bg-sky-500/14 text-sky-100'
              : 'border-slate-400/18 bg-[#0c1220]/80 text-slate-300 hover:border-slate-300/35'
          "
          @click="selectStep(s.id)"
        >
          <div class="flex items-center justify-between text-[10px] font-mono mb-0.5">
            <span class="font-bold">{{ s.pct }}</span>
            <span class="text-slate-400">STEP {{ s.id + 1 }}</span>
          </div>
          <div class="text-xs font-bold text-white leading-tight">{{ s.label }}</div>
          <div class="text-[10px] text-slate-400 mt-0.5">{{ s.desc }}</div>
        </button>
      </div>

      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sky-400/45 bg-sky-500/15 text-sky-200 text-xs font-mono hover:bg-sky-500/25 cursor-pointer whitespace-nowrap shrink-0"
        @click="toggleAutoPlay"
      >
        <svg class="w-3 h-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <rect v-if="playing" x="3.5" y="3.5" width="9" height="9" rx="1.5" />
          <polygon v-else points="4,3 13,8 4,13" />
        </svg>
        <span>{{ playing ? '停止' : '自动播放' }}</span>
      </button>
    </div>

    <!-- Split View: Partial JSX Stream vs Locked-Height Bubble -->
    <div class="grid grid-cols-12 gap-4 items-stretch">
      <div class="col-span-5 bp-panel p-3.5 flex flex-col justify-between min-w-0">
        <div>
          <div class="flex items-center justify-between text-[10px] font-mono text-sky-300 mb-2">
            <span>流式收到的片段</span>
            <span>{{ steps[step].pct }}</span>
          </div>
          <pre class="text-[10.5px] leading-[1.55] bg-[#04070e] border border-slate-400/18 rounded-lg p-3 text-slate-200 whitespace-pre-wrap m-0 h-[176px]">{{ streamSnippets[step] }}<span v-if="step < 2" class="inline-block w-1.5 h-3 bg-sky-400 animate-pulse ml-0.5 align-middle" /></pre>
        </div>
        <div class="text-[10.5px] text-slate-400 mt-2">
          哪怕只吐了一半标签，外层聊天消息也不会白屏报错。
        </div>
      </div>

      <div class="col-span-7 bp-panel-accent p-3.5 flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-400/15">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-sky-400" />
            <span class="text-sm font-bold text-white">ChatGPT 回复气泡预览</span>
          </div>
          <span :class="statusTag.cls" class="text-[10px] font-mono">{{ statusTag.text }}</span>
        </div>

        <p class="text-xs text-slate-200 m-0 my-2">东京整体比旧金山高 <strong class="text-sky-300">+3.4°C</strong>，下面是动态行李清单：</p>

        <!-- Exact 132px Locked-Height Slot (anti-CLS) -->
        <div class="h-[132px] rounded-lg border px-3 py-2.5 flex flex-col justify-between transition-colors" :class="step === 3 ? 'border-rose-400/35 bg-rose-500/[0.06]' : step === 2 ? 'border-emerald-400/35 bg-[#060b16]' : 'border-amber-400/35 bg-amber-500/[0.05]'">
          <template v-if="step === 0">
            <div class="text-[10px] font-mono text-sky-300">预留容器 · 等待组件参数抵达</div>
            <div class="space-y-2 my-auto">
              <div class="h-3.5 rounded bg-slate-500/20 w-2/3" />
              <div class="h-3.5 rounded bg-slate-500/15 w-1/2" />
            </div>
            <div class="text-[9.5px] font-mono text-slate-400">高度锁死：132px</div>
          </template>

          <template v-else-if="step === 1">
            <div class="flex items-center justify-between text-[10px] font-mono text-amber-200">
              <span>Checklist Skeleton Placeholder</span>
              <span>CLS = 0</span>
            </div>
            <div class="space-y-2 my-auto">
              <div class="h-5 rounded obs-skel w-full" />
              <div class="h-5 rounded obs-skel w-11/12" />
              <div class="h-5 rounded obs-skel w-4/5" />
            </div>
            <div class="text-[9.5px] font-mono text-amber-200/80">高度锁死：132px · 下方操作栏纹丝不动</div>
          </template>

          <template v-else-if="step === 2">
            <div class="flex items-center justify-between text-[10px] font-mono text-emerald-300">
              <span>真实组件原地替换完成</span>
              <span>Δheight = 0px</span>
            </div>
            <div class="flex flex-col gap-1.5 my-auto">
              <button
                v-for="item in checklistItems"
                :key="item.id"
                type="button"
                class="flex items-center gap-2 rounded border px-2 py-1 text-[11px] cursor-pointer text-left transition"
                :class="checked[item.id] ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100 line-through' : 'bg-white/[0.04] border-slate-400/20 text-slate-200'"
                @click="checked[item.id] = !checked[item.id]"
              >
                <svg class="w-3 h-3 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
                  <path v-if="checked[item.id]" d="M4.5 7.2L6.3 9L9.6 5.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
                <span>{{ item.label }}</span>
              </button>
            </div>
            <div class="text-[9.5px] font-mono text-emerald-300/80">高度锁死：132px · 无任何上下跳动</div>
          </template>

          <template v-else>
            <div class="text-[10px] font-mono text-rose-300">未在白名单 / 语法损坏 · 局部退回纯文本</div>
            <div class="text-xs text-slate-200 bg-[#050811] border border-slate-400/20 rounded p-2 font-mono leading-relaxed my-auto">
              已安全跳过 &lt;RawScript&gt;；建议携带：折叠伞、防风外套、透气上衣 × 5。
            </div>
            <div class="text-[9.5px] font-mono text-slate-400">其余消息内容正常显示，不崩整条回答</div>
          </template>
        </div>

        <!-- Anchor footer proving zero layout shift -->
        <div class="mt-2 pt-2 border-t border-slate-400/15 flex items-center justify-between text-[10.5px] font-mono text-slate-400">
          <span>下方追问输入框（锚点不动）</span>
          <span class="px-2 py-0.5 rounded border border-slate-400/25 bg-[#050811] text-slate-300">继续追问...</span>
        </div>
      </div>
    </div>
  </div>
</template>
