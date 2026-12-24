<script lang="ts">
  interface CoreModule {
    id: string
    name: string
    tag: string
    metric: string
    downlink: string
    uplink: string
    desc: string
  }

  let active = $state(0)

  const modules: CoreModule[] = [
    {
      id: '01',
      name: '服务端流式编译器',
      tag: 'Server Streaming Compiler',
      metric: 'Low single-digit CPU%',
      downlink: '容错闭合半截 JSX + 白名单校验 + 拆出 UI Tree JSON 与受限可执行 JS，顺手提前拉资源',
      uplink: '不在点击热路径上：用户切单位、拖滑块都不用回服务端，也不再问大模型',
      desc: '守在门口的安检员加翻译官，把模型随时可能写歪的字符流整理成干净稳定的结构。',
    },
    {
      id: '02',
      name: '客户端沙箱运行时',
      tag: 'Client Sandbox Runtime',
      metric: '0 LLM RTT',
      downlink: '把模型生成的逻辑关进小笼子，不让碰 DOM、Cookie、本地存储或任意外网',
      uplink: '接到点击/拖动事件 -> 沙箱里跑 setState -> 算出差量补丁发给外层渲染器',
      desc: '自带轻量 Reconciler 和状态引擎驱动 useState，上线前还会自动跑红队扫雷。',
    },
    {
      id: '03',
      name: '平台原生渲染器',
      tag: 'Platform-Native Renderer',
      metric: 'React · SwiftUI · Compose',
      downlink: '把同一份 UI Tree JSON 映射成各端原生组件，暗黑模式和无障碍由设计系统兜底',
      uplink: '只刷新变动的节点，保留 60fps 原生滚动手感，手机端坚决不用 WebView',
      desc: '既像原生 App 一样顺滑，又能靠 OTA 热更新下发样式和映射规则，免去全量发版。',
    },
  ]
</script>

<div class="mt-2 tabular">
  <svg viewBox="0 0 980 124" class="w-full h-auto max-h-[126px] mb-2 select-none" aria-hidden="true">
    <text x="16" y="18" fill="#a5b4fc" font-size="9.5" font-family="JetBrains Mono, monospace">DOWNLINK · STREAMING RENDER (LLM TOKEN -&gt; NATIVE UI)</text>
    <rect x="16" y="30" width="150" height="44" rx="10" fill="#0d1022" stroke="rgba(165,180,252,0.28)" />
    <text x="91" y="50" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">LLM 吐出 Token</text>
    <text x="91" y="65" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="JetBrains Mono, monospace">MD + JSX + JS</text>

    <path d="M168 52 L214 52" stroke="#818cf8" stroke-width="2" />
    <polygon points="217,52 210,48 210,56" fill="#818cf8" />

    <rect
      x="220"
      y="30"
      width="206"
      height="44"
      rx="10"
      fill={active === 0 ? 'rgba(129,140,248,0.22)' : '#0d1022'}
      stroke={active === 0 ? '#818cf8' : 'rgba(165,180,252,0.26)'}
      stroke-width={active === 0 ? 1.8 : 1.1}
    />
    <text x="323" y="50" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">① 服务端流式编译器</text>
    <text x="323" y="65" text-anchor="middle" fill="#a5b4fc" font-size="9" font-family="JetBrains Mono, monospace">AST · Validate · Tree+JS</text>

    <path d="M428 52 L474 52" stroke="#818cf8" stroke-width="2" />
    <polygon points="477,52 470,48 470,56" fill="#818cf8" />

    <rect
      x="480"
      y="30"
      width="206"
      height="44"
      rx="10"
      fill={active === 1 ? 'rgba(129,140,248,0.22)' : '#0d1022'}
      stroke={active === 1 ? '#818cf8' : 'rgba(165,180,252,0.26)'}
      stroke-width={active === 1 ? 1.8 : 1.1}
    />
    <text x="583" y="50" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">② 客户端沙箱运行时</text>
    <text x="583" y="65" text-anchor="middle" fill="#a5b4fc" font-size="9" font-family="JetBrains Mono, monospace">Reconciler · useState</text>

    <path d="M688 52 L734 52" stroke="#818cf8" stroke-width="2" />
    <polygon points="737,52 730,48 730,56" fill="#818cf8" />

    <rect
      x="740"
      y="30"
      width="224"
      height="44"
      rx="10"
      fill={active === 2 ? 'rgba(16,185,129,0.18)' : '#0d1022'}
      stroke={active === 2 ? '#34d399' : 'rgba(165,180,252,0.26)'}
      stroke-width={active === 2 ? 1.8 : 1.1}
    />
    <text x="852" y="50" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">③ 平台原生渲染器</text>
    <text x="852" y="65" text-anchor="middle" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono, monospace">Web · SwiftUI · Compose</text>

    <path d="M852 78 L852 104 L583 104 L583 78" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3" />
    <polygon points="583,75 579,82 587,82" fill="#34d399" />
    <rect x="614" y="92" width="212" height="22" rx="11" fill="#061813" stroke="#34d399" />
    <text x="720" y="106.5" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-family="JetBrains Mono, monospace">UPLINK: setState -&gt; 0 LLM RTT</text>
    <text x="16" y="108" fill="#64748b" font-size="9.5" font-family="JetBrains Mono, monospace">点滑块切单位都在本地 ② 与 ③ 之间完成，不走大模型</text>
  </svg>

  <div class="grid grid-cols-3 gap-4">
    {#each modules as mod, i (mod.id)}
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
          <span class="mono text-[11px] font-bold text-indigo-300">LAYER {mod.id}</span>
          <span class="mono text-[10px] px-1.5 py-0.5 rounded bg-white/6 text-slate-300">{mod.metric}</span>
        </div>
        <div class="text-sm font-bold text-white">{mod.name}</div>
        <div class="mono text-[10.5px] text-slate-400 mt-0.5">{mod.tag}</div>
      </button>
    {/each}
  </div>

  <div class="kinetic-card-accent mt-4 p-5 grid grid-cols-12 gap-5 items-center">
    <div class="col-span-5">
      <div class="mono text-[11px] uppercase tracking-wider text-indigo-300 mb-1">
        Layer {modules[active].id} · {modules[active].tag}
      </div>
      <div class="text-base font-bold text-white leading-snug">{modules[active].desc}</div>
    </div>
    <div class="col-span-7 grid grid-cols-2 gap-3 text-xs">
      <div class="rounded-xl bg-[#070914] border border-indigo-300/25 p-3">
        <div class="mono text-[10px] text-indigo-300 mb-1">下行 · 边吐字边出界面</div>
        <div class="text-slate-200 leading-relaxed">{modules[active].downlink}</div>
      </div>
      <div class="rounded-xl bg-[#070914] border border-emerald-300/25 p-3">
        <div class="mono text-[10px] text-emerald-300 mb-1">上行 · 本地 0 次模型往返</div>
        <div class="text-slate-200 leading-relaxed">{modules[active].uplink}</div>
      </div>
    </div>
  </div>
</div>
