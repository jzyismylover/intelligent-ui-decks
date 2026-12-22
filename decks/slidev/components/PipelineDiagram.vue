<script setup lang="ts">
import { ref } from 'vue'

const active = ref(0)
const stages = [
  {
    step: '01',
    title: 'Model Inference',
    badge: 'Markdown + JSX + JS',
    color: 'cyan',
    summary: '模型输出混合文档流，决定“说什么”和“用什么原语呈现”。',
    detail: '受限原语（Card / Grid / Slider / Table）+ 默认设计系统，模型只需专注结构判断（Judgment）。',
  },
  {
    step: '02',
    title: 'Server-Side Compiler',
    badge: 'Streaming AST / IR',
    color: 'amber',
    summary: '后端边收 token 边增量编译为可执行 JS 程序 + 结构化 JSON。',
    detail: '无需等回答全部结束即可下发可执行片段；早期 CPU >+100%，靠 Codex 剖析优化降至低个位数百分比。',
  },
  {
    step: '03',
    title: 'Client Sandbox Runtime',
    badge: 'Isolated Execution',
    color: 'violet',
    summary: '客户端沙箱安全执行本地状态逻辑（如 useState、筛选、计算）。',
    detail: '受限 API + 自动化红队演练防 Prompt Injection 与数据外泄；交互更新零 LLM 往返延迟。',
  },
  {
    step: '04',
    title: 'Platform-Native Renderer',
    badge: 'Web / iOS / Android',
    color: 'emerald',
    summary: '将抽象原语直接映射为平台原生组件，彻底告别移动端 WebView。',
    detail: '统一符合 ChatGPT 设计语言，滑块、按钮、表格具备原生手势与流畅度。',
  },
]
</script>

<template>
  <div class="mt-3">
    <div class="grid grid-cols-4 gap-3">
      <button
        v-for="(s, idx) in stages"
        :key="s.step"
        class="text-left rounded-xl p-3.5 border transition cursor-pointer"
        :class="active === idx ? 'bg-cyan-500/12 border-cyan-400/60 shadow-lg shadow-cyan-950/50' : 'bg-white/[0.03] border-white/10 hover:border-white/25'"
        @click="active = idx"
      >
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-mono text-cyan-300 font-bold">STAGE {{ s.step }}</span>
          <span v-if="idx < 3" class="text-slate-500 text-xs">→</span>
        </div>
        <div class="text-sm font-bold text-white leading-snug">{{ s.title }}</div>
        <div class="text-[10.5px] font-mono text-slate-400 mt-1">{{ s.badge }}</div>
      </button>
    </div>

    <div class="glass-card mt-4 p-5 border-cyan-400/25 flex items-start justify-between gap-6">
      <div class="max-w-3xl">
        <div class="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1">
          Stage {{ stages[active].step }} · {{ stages[active].badge }}
        </div>
        <div class="text-lg font-bold text-white mb-1.5">{{ stages[active].summary }}</div>
        <p class="text-sm text-slate-300 leading-relaxed m-0">{{ stages[active].detail }}</p>
      </div>
      <div class="text-[11px] font-mono text-slate-400 shrink-0 text-right">
        点击任意阶段卡片<br />切换技术细节
      </div>
    </div>
  </div>
</template>
