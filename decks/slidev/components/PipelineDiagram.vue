<script setup lang="ts">
import { ref } from 'vue'

const active = ref(0)

const modules = [
  {
    id: 'compiler',
    step: '01',
    title: '服务端流式编译器',
    en: 'Server Streaming Compiler',
    metric: '低个位数 % CPU',
    summary: '边收模型吐出的字，边补齐半截 JSX、校验白名单并吐出双产物。',
    bullets: '容错补全标签 · 输出 UI Tree JSON + 受限 JS · 扫到图片/数据链接提前预取。',
  },
  {
    id: 'sandbox',
    step: '02',
    title: '客户端沙箱运行时',
    en: 'Client Sandbox Runtime',
    metric: '0 次模型往返',
    summary: '把代码关在小笼子里跑，自带轻量 Reconciler 管着本地 useState。',
    bullets: '碰不到 DOM / Cookie / 外网 · 上线前跑自动红队模拟注入、逃逸与外泄。',
  },
  {
    id: 'native',
    step: '03',
    title: '平台原生渲染器',
    en: 'Platform-Native Renderer',
    metric: 'Web · iOS · Android',
    summary: '同一份 UI Tree 映射 React / SwiftUI / Compose，手机端不用 WebView。',
    bullets: '暗黑模式与无障碍交给设计系统 · 样式和映射规则支持 OTA 热更新免发版。',
  },
]
</script>

<template>
  <div class="mt-2 flex flex-col gap-3">
    <!-- Bidirectional Flow SVG -->
    <svg viewBox="0 0 880 156" class="w-full h-auto select-none" aria-hidden="true">
      <rect x="2" y="2" width="876" height="152" rx="12" fill="#060b16" stroke="rgba(148,163,184,0.2)" />
      <text x="20" y="22" fill="#7dd3fc" style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace">DOWNLINK · STREAMING RENDER PIPELINE (TOKEN -&gt; NATIVE UI)</text>

      <!-- LLM Token Source -->
      <rect x="18" y="34" width="136" height="60" rx="8" fill="#0c1220" stroke="rgba(148,163,184,0.32)" />
      <text x="86" y="59" text-anchor="middle" fill="#f8fafc" style="font-size: 11px; font-weight: 700">LLM Token Stream</text>
      <text x="86" y="77" text-anchor="middle" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">MDX + JSX + JS</text>

      <!-- Arrow 0->1 -->
      <path d="M156 64 L196 64" stroke="#38bdf8" stroke-width="2" />
      <polygon points="200,64 193,60 193,68" fill="#38bdf8" />

      <!-- Module 1 -->
      <rect
        x="202"
        y="34"
        width="192"
        height="60"
        rx="8"
        :fill="active === 0 ? 'rgba(56,189,248,0.16)' : '#0c1526'"
        :stroke="active === 0 ? '#38bdf8' : 'rgba(56,189,248,0.35)'"
        stroke-width="1.6"
      />
      <text x="298" y="56" text-anchor="middle" fill="#38bdf8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">MODULE 01</text>
      <text x="298" y="73" text-anchor="middle" fill="#f8fafc" style="font-size: 11px; font-weight: 700">服务端流式编译器</text>
      <text x="298" y="86" text-anchor="middle" fill="#94a3b8" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">AST · UI Tree + JS</text>

      <!-- Arrow 1->2 -->
      <path d="M396 64 L436 64" stroke="#38bdf8" stroke-width="2" />
      <polygon points="440,64 433,60 433,68" fill="#38bdf8" />

      <!-- Module 2 -->
      <rect
        x="442"
        y="34"
        width="192"
        height="60"
        rx="8"
        :fill="active === 1 ? 'rgba(56,189,248,0.16)' : '#0c1526'"
        :stroke="active === 1 ? '#38bdf8' : 'rgba(56,189,248,0.35)'"
        stroke-width="1.6"
      />
      <text x="538" y="56" text-anchor="middle" fill="#38bdf8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">MODULE 02</text>
      <text x="538" y="73" text-anchor="middle" fill="#f8fafc" style="font-size: 11px; font-weight: 700">客户端沙箱运行时</text>
      <text x="538" y="86" text-anchor="middle" fill="#94a3b8" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">Reconciler · useState</text>

      <!-- Arrow 2->3 -->
      <path d="M636 64 L676 64" stroke="#34d399" stroke-width="2" />
      <polygon points="680,64 673,60 673,68" fill="#34d399" />

      <!-- Module 3 -->
      <rect
        x="682"
        y="34"
        width="180"
        height="60"
        rx="8"
        :fill="active === 2 ? 'rgba(52,211,153,0.16)' : '#0c1526'"
        :stroke="active === 2 ? '#34d399' : 'rgba(52,211,153,0.4)'"
        stroke-width="1.6"
      />
      <text x="772" y="56" text-anchor="middle" fill="#6ee7b7" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">MODULE 03</text>
      <text x="772" y="73" text-anchor="middle" fill="#f8fafc" style="font-size: 11px; font-weight: 700">平台原生渲染器</text>
      <text x="772" y="86" text-anchor="middle" fill="#a7f3d0" style="font-size: 8.5px; font-family: 'JetBrains Mono', monospace">React / SwiftUI / Compose</text>

      <!-- Uplink Loop (Local Interaction, 0 LLM RTT) -->
      <path d="M772 96 L772 126 Q772 134 762 134 L548 134 Q538 134 538 126 L538 98" fill="none" stroke="#34d399" stroke-width="1.8" stroke-dasharray="5 3" />
      <polygon points="538,95 534,102 542,102" fill="#34d399" />
      <rect x="572" y="122" width="166" height="22" rx="11" fill="#06221b" stroke="rgba(52,211,153,0.55)" />
      <text x="655" y="136.5" text-anchor="middle" fill="#6ee7b7" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">上行 · setState (0 次往返)</text>
      <text x="20" y="136" fill="#94a3b8" style="font-size: 9px; font-family: 'JetBrains Mono', monospace">点一下 / 拖一下 -&gt; 沙箱算出差异 -&gt; 原生层局部刷新（毫秒级本地响应）</text>
    </svg>

    <!-- Interactive Module Cards -->
    <div class="grid grid-cols-3 gap-3">
      <button
        v-for="(m, idx) in modules"
        :key="m.id"
        type="button"
        class="text-left rounded-xl p-3 border transition cursor-pointer"
        :class="
          active === idx
            ? 'bg-sky-500/12 border-sky-400/60 shadow-[0_10px_28px_rgba(2,132,199,0.2)]'
            : 'bg-[#0c1220]/85 border-slate-400/16 hover:border-slate-300/35'
        "
        @click="active = idx"
      >
        <div class="flex items-center justify-between mb-1">
          <span class="text-[10.5px] font-mono text-sky-300 font-semibold tabular">MODULE {{ m.step }}</span>
          <span class="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-300 tabular">{{ m.metric }}</span>
        </div>
        <div class="text-sm font-bold text-white leading-snug">{{ m.title }}</div>
        <div class="text-[10px] font-mono text-slate-400 mt-0.5">{{ m.en }}</div>
      </button>
    </div>

    <div class="bp-panel-accent px-4 py-3 flex items-center justify-between gap-4">
      <div>
        <div class="text-[10.5px] font-mono uppercase tracking-wider text-sky-300 mb-0.5">
          {{ modules[active].title }} · {{ modules[active].metric }}
        </div>
        <div class="text-sm font-bold text-white">{{ modules[active].summary }}</div>
        <div class="text-xs text-slate-300 mt-0.5">{{ modules[active].bullets }}</div>
      </div>
      <div class="text-[10.5px] font-mono text-slate-400 shrink-0 text-right">
        点击模块卡片<br />切换职责详情
      </div>
    </div>
  </div>
</template>
