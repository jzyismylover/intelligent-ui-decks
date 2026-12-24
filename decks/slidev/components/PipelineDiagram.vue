<script setup lang="ts">
import { ref } from 'vue'

const active = ref(0)
const stages = [
  {
    step: '01',
    title: 'Model Inference',
    badge: 'MDX + JSX + useState',
    metric: 'Token Stream',
    summary: '模型输出混合文档流，自主决策“说什么”与“何时合成微应用”。',
    detail: '依托 <Card> / <Grid> / <Slider> / <Table> 受限原语与默认设计系统，后训练预算集中在 Judgment 而非写 CSS。',
  },
  {
    step: '02',
    title: 'Server-Side Compiler',
    badge: 'Incremental AST / IR',
    metric: 'Low Single-Digit CPU',
    summary: '服务端边收 token 边增量编译为可执行 JS 程序 + 结构化 JSON。',
    detail: '无需等待全文闭合即可先行下发合法子树并做原语白名单校验；经 Codex 剖析将早期 >+100% CPU 开销压回低个位数%。',
  },
  {
    step: '03',
    title: 'Client Sandbox Runtime',
    badge: 'Isolated Execution',
    metric: '0 LLM Round-Trip',
    summary: '客户端隔离沙箱执行本地状态与回调，筛选/换算毫秒级即时响应。',
    detail: '剥离网络与宿主敏感上下文访问权限，配合持续自动化红队（Red-teaming）拦截 Prompt Injection 与数据外泄。',
  },
  {
    step: '04',
    title: 'Platform-Native Renderer',
    badge: 'Web · iOS · Android',
    metric: 'Zero WebView',
    summary: '将抽象 UI 树直接映射至各端原生组件，彻底告别移动端 WebView。',
    detail: '避免聊天流内嵌网页带来的滚动割裂、内存膨胀与崩溃，保持统一的对话视觉语言与原生手势阻尼。',
  },
]
</script>

<template>
  <div class="mt-2">
    <!-- SVG Signal Track -->
    <svg viewBox="0 0 880 34" class="w-full h-8 mb-1 select-none" aria-hidden="true">
      <line x1="110" y1="17" x2="770" y2="17" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" stroke-dasharray="4 4" />
      <line
        x1="110"
        y1="17"
        :x2="110 + active * 220"
        y2="17"
        stroke="#38bdf8"
        stroke-width="2.2"
      />
      <g v-for="(s, idx) in stages" :key="s.step">
        <circle
          :cx="110 + idx * 220"
          cy="17"
          :r="active === idx ? 7 : 4.5"
          :fill="idx <= active ? '#38bdf8' : '#0f172a'"
          stroke="#38bdf8"
          stroke-width="1.6"
        />
      </g>
    </svg>

    <div class="grid grid-cols-4 gap-3">
      <button
        v-for="(s, idx) in stages"
        :key="s.step"
        type="button"
        class="text-left rounded-xl p-3.5 border transition cursor-pointer"
        :class="
          active === idx
            ? 'bg-sky-500/12 border-sky-400/60 shadow-[0_12px_32px_rgba(2,132,199,0.22)]'
            : 'bg-[#0c1220]/85 border-slate-400/16 hover:border-slate-300/35'
        "
        @click="active = idx"
      >
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[11px] font-mono text-sky-300 font-semibold tabular">STAGE {{ s.step }}</span>
          <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-300 tabular">{{ s.metric }}</span>
        </div>
        <div class="text-sm font-bold text-white leading-snug">{{ s.title }}</div>
        <div class="text-[10.5px] font-mono text-slate-400 mt-1">{{ s.badge }}</div>
      </button>
    </div>

    <div class="bp-panel-accent mt-3.5 p-4.5 flex items-start justify-between gap-6">
      <div class="max-w-3xl">
        <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300 mb-1.5">
          <span>Stage {{ stages[active].step }} · {{ stages[active].badge }}</span>
          <span class="text-slate-500">/</span>
          <span class="text-slate-300">{{ stages[active].metric }}</span>
        </div>
        <div class="text-base font-bold text-white mb-1">{{ stages[active].summary }}</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">{{ stages[active].detail }}</p>
      </div>
      <div class="text-[11px] font-mono text-slate-400 shrink-0 text-right">
        点击阶段节点<br />检视架构边界
      </div>
    </div>
  </div>
</template>
