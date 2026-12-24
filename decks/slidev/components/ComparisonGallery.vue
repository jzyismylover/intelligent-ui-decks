<script setup lang="ts">
import compareQuadImg from '../../../content/assets/compare-quad.png'

const legends = [
  { key: 'Markdown', tone: 'text-slate-300 border-slate-400/25', desc: '静态表格最省，无交互' },
  { key: 'Prebuilt Cards', tone: 'text-amber-200 border-amber-400/28', desc: '双单城卡，缺温差清单' },
  { key: 'Raw HTML', tone: 'text-rose-300 border-rose-400/32', desc: '白底 WebView 割裂气泡' },
  { key: 'Intelligent UI', tone: 'text-sky-200 border-sky-400/45', desc: '原生暗色微应用，交互完整' },
]
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="rounded-xl border border-sky-400/30 bg-[#050811] p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.5)]">
      <img
        :src="compareQuadImg"
        alt="四态渲染效果实测对比：Markdown、Prebuilt Cards、Raw HTML 与 Intelligent UI（东京 vs 旧金山 5 天天气对比）"
        class="block w-full max-h-[360px] object-contain mx-auto rounded-lg"
      />
    </div>
    <div class="grid grid-cols-4 gap-2 text-[10.5px] leading-tight">
      <div
        v-for="item in legends"
        :key="item.key"
        class="rounded-lg border bg-[#0b1120]/90 px-2.5 py-1.5 flex flex-col gap-0.5"
        :class="item.tone"
      >
        <span class="font-mono font-bold whitespace-nowrap">{{ item.key }}</span>
        <span class="text-slate-300 whitespace-nowrap">{{ item.desc }}</span>
      </div>
    </div>
  </div>
</template>
