<script lang="ts">
  let active = $state(0)
  const stages = [
    { id: '01', name: 'Model Output', tag: 'MDX + JSX + JS', desc: '模型输出混合文档流，决定回答内容与 UI 原语结构。', note: '受限原语 + 默认设计系统 → 训练重心聚焦 Judgment。' },
    { id: '02', name: 'Server Compiler', tag: 'Streaming AST/IR', desc: '边流式接收 token 边增量编译为 JS 程序 + JSON 数据。', note: '早期压测 CPU >+100%，用 Codex 优化降至低个位数百分比。' },
    { id: '03', name: 'Client Sandbox', tag: 'Isolated Runtime', desc: '隔离执行本地状态与事件回调，交互更新零 LLM 往返。', note: '自动化红队演练验证 Prompt Injection 与数据外泄防护。' },
    { id: '04', name: 'Native Renderer', tag: 'Web / iOS / Android', desc: '映射到平台原生组件，彻底规避移动端 WebView 生硬卡顿。', note: '回答未生成完即可实时点击、切换与拖动。' },
  ]
</script>

<div class="mt-4">
  <div class="grid grid-cols-4 gap-3">
    {#each stages as s, i (s.id)}
      <button
        class={`text-left p-4 rounded-2xl border transition cursor-pointer ${
          active === i
            ? 'bg-violet-500/20 border-violet-400 shadow-lg shadow-violet-950/50'
            : 'bg-slate-900/50 border-white/10 hover:border-white/25'
        }`}
        onclick={() => (active = i)}
      >
        <div class="mono text-[11px] font-bold text-cyan-300 mb-1">STAGE {s.id}</div>
        <div class="text-sm font-bold text-white">{s.name}</div>
        <div class="mono text-[10.5px] text-slate-400 mt-1">{s.tag}</div>
      </button>
    {/each}
  </div>
  <div class="kinetic-card mt-4 p-5 border-violet-400/35">
    <div class="mono text-[11px] uppercase tracking-wider text-violet-300 mb-1">
      Stage {stages[active].id} · {stages[active].tag}
    </div>
    <div class="text-lg font-bold text-white mb-1">{stages[active].desc}</div>
    <div class="text-sm text-slate-300">{stages[active].note}</div>
  </div>
</div>
