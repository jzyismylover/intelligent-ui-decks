<script lang="ts">
  let active = $state(0)
  const stages = [
    {
      id: '01',
      name: 'Model Output',
      tag: 'MDX + JSX + JS',
      metric: 'Token Stream',
      desc: '模型输出混合文档流，自主判断何时用纯文本、何时合成微界面。',
      note: '受限语义原语 + 宿主默认设计系统 → 后训练预算聚焦 Judgment。',
    },
    {
      id: '02',
      name: 'Server Compiler',
      tag: 'Streaming AST/IR',
      metric: 'Low CPU %',
      desc: '边流式接收 token 边增量编译为可执行 JS 程序 + 结构化 JSON。',
      note: '校验原语白名单并提前下发闭合子树；用 Codex 将 CPU 从 >+100% 压回低个位数%。',
    },
    {
      id: '03',
      name: 'Client Sandbox',
      tag: 'Isolated Runtime',
      metric: '0 LLM Calls',
      desc: '隔离执行端侧本地状态与事件回调，交互重算毫秒级响应。',
      note: '最小化 API 暴露，配合自动化红队持续验证 Prompt Injection 与外泄防护。',
    },
    {
      id: '04',
      name: 'Native Renderer',
      tag: 'Web · iOS · Android',
      metric: 'No WebView',
      desc: '直接映射至各平台原生组件，彻底告别移动端 WebView 割裂与卡顿。',
      note: '回答尚未生成结束时，前半段已挂载控件即可顺滑点击与拖动。',
    },
  ]
</script>

<div class="mt-2 tabular">
  <svg viewBox="0 0 920 34" class="w-full h-8 mb-1 select-none" aria-hidden="true">
    <line x1="115" y1="17" x2="805" y2="17" stroke="rgba(165,180,252,0.22)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="115" y1="17" x2={115 + active * 230} y2="17" stroke="#818cf8" stroke-width="2.4" />
    {#each stages as s, i (s.id)}
      <circle
        cx={115 + i * 230}
        cy="17"
        r={active === i ? 7 : 4.5}
        fill={i <= active ? '#818cf8' : '#0d1022'}
        stroke="#818cf8"
        stroke-width="1.6"
      />
    {/each}
  </svg>

  <div class="grid grid-cols-4 gap-3.5">
    {#each stages as s, i (s.id)}
      <button
        type="button"
        class={`text-left p-4 rounded-2xl border transition cursor-pointer ${
          active === i
            ? 'bg-indigo-500/20 border-indigo-400 shadow-lg shadow-indigo-950/60'
            : 'bg-[#0d1022]/85 border-indigo-200/14 hover:border-indigo-300/35'
        }`}
        onclick={() => (active = i)}
      >
        <div class="flex items-center justify-between mb-1.5">
          <span class="mono text-[11px] font-bold text-indigo-300">STAGE {s.id}</span>
          <span class="mono text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-slate-300">{s.metric}</span>
        </div>
        <div class="text-sm font-bold text-white">{s.name}</div>
        <div class="mono text-[10.5px] text-slate-400 mt-1">{s.tag}</div>
      </button>
    {/each}
  </div>

  <div class="kinetic-card-accent mt-4 p-5 flex items-start justify-between gap-6">
    <div>
      <div class="mono text-[11px] uppercase tracking-wider text-indigo-300 mb-1">
        Stage {stages[active].id} · {stages[active].tag} · {stages[active].metric}
      </div>
      <div class="text-lg font-bold text-white mb-1">{stages[active].desc}</div>
      <div class="text-sm text-slate-300">{stages[active].note}</div>
    </div>
    <div class="mono text-[11px] text-slate-400 shrink-0 text-right">
      点击阶段节点<br />切换架构剖面
    </div>
  </div>
</div>
