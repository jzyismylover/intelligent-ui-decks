<script lang="ts">
  import { onDestroy } from 'svelte'

  type StepId = 1 | 2 | 3 | 4

  interface StageSpec {
    id: StepId
    label: string
    badge: string
    height: string
    cls: string
    code: string
    note: string
  }

  const steps: StageSpec[] = [
    {
      id: 1,
      label: '25% 文本先到',
      badge: 'Streaming · AST Pending',
      height: '132px',
      cls: '0',
      code: `## 东京 vs 旧金山 5 天天气\n东京整体比旧金山暖 3.4°C。\n\n<Checklist items={[`,
      note: '标签刚吐一半，直接渲染会报错或闪烁；先出正文和标题，让用户知道回复已经开始了。',
    },
    {
      id: 2,
      label: '55% 骨架锁高占位',
      badge: 'Skeleton · 132px · CLS 0',
      height: '132px',
      cls: '0',
      code: `## 东京 vs 旧金山 5 天天气\n东京整体比旧金山暖 3.4°C。\n\n<Checklist items={[\n  { label: "防风薄外套",\n  // 后续数据仍在到达...`,
      note: '强数据依赖组件先画类型匹配的骨架占位并锁死 132px 高度，底部的操作栏纹丝不动。',
    },
    {
      id: 3,
      label: '100% 闭合平滑替换',
      badge: 'Ready · Zero Jump',
      height: '132px',
      cls: '0',
      code: `<Checklist items={[\n  { label: "防风薄外套（海雾）" },\n  { label: "折叠伞（周三小雨）" },\n  { label: "轻便步行鞋" }\n]} />`,
      note: '数据和闭合标签到齐，真实勾选项原地替换掉骨架，外框高度依旧是 132px，零跳动。',
    },
    {
      id: 4,
      label: '异常兜底',
      badge: 'Error Boundary Fallback',
      height: '132px',
      cls: '0',
      code: `<RawScript>fetch("https://...")\n  // 越权标签或语法损坏\n</RawScript>\n-> 编译器/边界拦截，降级纯文本`,
      note: '万一某个节点写坏或撞上白名单，局部 Error Boundary 只把它退回纯文本，不拖崩整条回答。',
    },
  ]

  let activeStep = $state<StepId>(2)
  let autoPlaying = $state(false)
  let timer: ReturnType<typeof setInterval> | null = null

  const current = $derived(steps[activeStep - 1])

  function stopAuto() {
    if (timer) clearInterval(timer)
    timer = null
    autoPlaying = false
  }

  function selectStep(id: StepId) {
    stopAuto()
    activeStep = id
  }

  function toggleAuto() {
    if (autoPlaying) {
      stopAuto()
      return
    }
    autoPlaying = true
    activeStep = 1
    timer = setInterval(() => {
      if (activeStep >= 4) {
        stopAuto()
        return
      }
      activeStep = (activeStep + 1) as StepId
    }, 1500)
  }

  onDestroy(stopAuto)
</script>

<div class="space-y-3 tabular">
  <div class="flex items-center justify-between gap-3">
    <div class="grid grid-cols-4 gap-2 flex-1">
      {#each steps as s (s.id)}
        <button
          type="button"
          class={`px-3 py-2 rounded-xl border text-left transition cursor-pointer ${
            activeStep === s.id
              ? s.id === 4
                ? 'bg-amber-500/18 border-amber-400/60 text-amber-100'
                : 'bg-indigo-500/22 border-indigo-400 text-white'
              : 'bg-[#0d1022]/85 border-indigo-200/16 text-slate-300 hover:border-indigo-300/40'
          }`}
          onclick={() => selectStep(s.id)}
        >
          <div class="mono text-[10px] opacity-75">STEP 0{s.id}</div>
          <div class="text-xs font-bold mt-0.5">{s.label}</div>
        </button>
      {/each}
    </div>
    <button
      type="button"
      class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/20 border border-indigo-400/50 text-indigo-100 mono text-[11px] hover:bg-indigo-500/35 cursor-pointer whitespace-nowrap"
      onclick={toggleAuto}
    >
      <svg class="w-3 h-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <polygon points="4,3 13,8 4,13" />
      </svg>
      <span>{autoPlaying ? '播放中...' : '自动演示'}</span>
    </button>
  </div>

  <div class="grid grid-cols-12 gap-4 items-stretch">
    <div class="col-span-6 kinetic-card p-4 flex flex-col justify-between min-w-0">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="mono text-[11px] text-indigo-300">实时接收到的半截源码</span>
          <span class="mono text-[10px] px-2 py-0.5 rounded bg-white/6 text-slate-300">{current.badge}</span>
        </div>
        <pre class="mono text-[11.5px] leading-relaxed bg-[#050712] border border-indigo-200/15 rounded-xl p-3.5 text-indigo-100 whitespace-pre-wrap m-0 min-h-[172px]">{current.code}{#if activeStep < 3}<span class="inline-block w-1.5 h-3.5 bg-indigo-400 ml-0.5 animate-pulse"></span>{/if}</pre>
      </div>
      <p class="text-xs text-slate-300 m-0 mt-3 leading-relaxed">{current.note}</p>
    </div>

    <div class="col-span-6 kinetic-card-accent p-4 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-2.5 pb-2 border-b border-indigo-200/15">
          <div>
            <div class="text-sm font-bold text-white">ChatGPT 对话气泡预览</div>
            <div class="mono text-[10.5px] text-indigo-200">东京整体比旧金山暖 3.4°C</div>
          </div>
          <span class="mono text-[10.5px] px-2 py-0.5 rounded-full bg-emerald-500/18 border border-emerald-400/40 text-emerald-200">
            高度锁定 {current.height} · CLS {current.cls}
          </span>
        </div>

        <div class="h-[132px] rounded-xl bg-[#070914] border border-indigo-200/18 p-3 flex flex-col justify-center overflow-hidden">
          {#if activeStep === 1}
            <div class="text-xs text-slate-400 mono mb-2">等待 &lt;Checklist /&gt; 属性到达...</div>
            <div class="h-4 w-3/4 rounded bg-white/8 mb-2"></div>
            <div class="h-4 w-1/2 rounded bg-white/6"></div>
          {:else if activeStep === 2}
            <div class="mono text-[10.5px] text-amber-200 mb-2">Streaming Skeleton 占位（已锁高 132px）</div>
            <div class="space-y-2">
              <div class="h-6 rounded skeleton-bar"></div>
              <div class="h-6 rounded skeleton-bar w-11/12"></div>
              <div class="h-6 rounded skeleton-bar w-4/5"></div>
            </div>
          {:else if activeStep === 3}
            <div class="space-y-2 text-xs">
              <div class="flex items-center gap-2 px-2.5 py-1.5 rounded bg-indigo-500/16 border border-indigo-400/35 text-indigo-100">
                <svg class="w-3.5 h-3.5 text-emerald-300 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
                  <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
                <span>防风薄外套（旧金山海雾）</span>
              </div>
              <div class="flex items-center gap-2 px-2.5 py-1.5 rounded bg-indigo-500/16 border border-indigo-400/35 text-indigo-100">
                <svg class="w-3.5 h-3.5 text-emerald-300 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
                  <path d="M4.5 7.2L6.2 8.9L9.6 5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
                <span>折叠伞（东京周三小雨）</span>
              </div>
              <div class="flex items-center gap-2 px-2.5 py-1.5 rounded bg-white/5 border border-white/12 text-slate-200">
                <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" stroke-width="1.3" />
                </svg>
                <span>轻便步行鞋</span>
              </div>
            </div>
          {:else}
            <div class="rounded-lg bg-amber-500/12 border border-amber-400/40 p-3 text-xs">
              <div class="mono text-[10.5px] text-amber-200 font-bold mb-1">局部 Error Boundary 已接管</div>
              <p class="text-slate-200 m-0 leading-relaxed">
                未通过白名单或语法损坏的节点已自动退回纯文本展示，上面的天气对比结论和其余正常控件不受影响。
              </p>
            </div>
          {/if}
        </div>
      </div>

      <div class="mt-3 pt-2.5 border-t border-indigo-200/15 flex items-center justify-between text-[11px] text-slate-300">
        <span>下方按钮位置始终固定（不跟着跳）</span>
        <span class="mono px-2.5 py-1 rounded bg-white/6 border border-white/12 text-slate-200">复制 · 赞 / 踩</span>
      </div>
    </div>
  </div>
</div>
