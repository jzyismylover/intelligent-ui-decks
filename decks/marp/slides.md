---
marp: true
theme: editorial
title: How OpenAI Built Intelligent UI in ChatGPT
paginate: true
size: 16:9
header: 'OPENAI INTELLIGENT UI · ENGINEERING MONOGRAPH (DEC 2026)'
footer: 'Marp Warm Monograph Edition · HTML & Editable PPTX'
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="split-7-5">
  <div>
    <div class="eyebrow">OPENAI ENGINEERING MONOGRAPH · DEC 2026</div>
    <h1>How OpenAI Built<br/><em style="color:#b84a27;font-weight:500;">Intelligent UI</em> in ChatGPT</h1>
    <p style="font-size:18px;color:#4f463d;margin:0 0 18px;">当 LLM 的回答不再止于静态 Markdown：从流式文本到原生可交互微界面的全链路拆解，附本地 <code>Codex CLI</code> 四态实测基准。</p>
    <div style="border-top:1px solid #ddd3c4;padding-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-family:'JetBrains Mono',monospace;color:#655b50;">
      <span>01 定义 · 02 四阶段流水线 · 03 四态实测 (-30.2%)</span>
      <a class="portal-link" href="/">← 返回对比门户</a>
    </div>
  </div>
  <div>
    <svg viewBox="0 0 360 250" width="100%" height="235">
      <rect x="4" y="4" width="352" height="242" rx="10" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.5"/><rect x="4" y="4" width="352" height="5" fill="#b84a27"/>
      <text x="18" y="27" fill="#b84a27" font-size="9.5" font-family="monospace" font-weight="700">FIG 01 · STREAMING MDX TO NATIVE UI</text>
      <rect x="18" y="40" width="144" height="86" rx="6" fill="#211c18"/><text x="28" y="58" fill="#f5c2ab" font-size="9" font-family="monospace">01 · MDX STREAM</text>
      <text x="28" y="76" fill="#f4efe8" font-size="9.5" font-family="monospace">const [d, setD] = 3;</text><text x="28" y="93" fill="#b8e1e4" font-size="9.5" font-family="monospace">&lt;Slider value={d}/&gt;</text><text x="28" y="110" fill="#b0a498" font-size="9" font-family="monospace">&lt;Checklist items/&gt;</text>
      <rect x="18" y="144" width="144" height="84" rx="6" fill="#faf6ee" stroke="#b84a27"/><text x="28" y="163" fill="#b84a27" font-size="9" font-family="monospace" font-weight="700">02 · AST + SANDBOX</text>
      <text x="28" y="182" fill="#1c1714" font-size="11" font-weight="700">Whitelist &amp; Local JS</text><text x="28" y="200" fill="#655b50" font-size="9.5" font-family="monospace">0ms LLM Round-Trip</text>
      <line x1="90" y1="126" x2="90" y2="144" stroke="#b84a27" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="162" y1="186" x2="188" y2="186" stroke="#1f5a60" stroke-width="1.8"/>
      <rect x="192" y="40" width="150" height="188" rx="8" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.4"/><text x="204" y="59" fill="#1f5a60" font-size="9" font-family="monospace" font-weight="700">03 · NATIVE WIDGET</text>
      <text x="204" y="79" fill="#1c1714" font-size="12" font-weight="700">Tokyo vs. SF · 5d</text>
      <rect x="204" y="90" width="126" height="24" rx="4" fill="#fffdf8" stroke="#1f5a60"/><text x="212" y="106" fill="#1f5a60" font-size="9.5" font-family="monospace" font-weight="700">Avg +3.3°C · °C | °F</text>
      <line x1="206" y1="134" x2="326" y2="134" stroke="#ddd3c4" stroke-width="4" stroke-linecap="round"/><line x1="206" y1="134" x2="284" y2="134" stroke="#b84a27" stroke-width="4" stroke-linecap="round"/><circle cx="284" cy="134" r="5.5" fill="#fffdf8" stroke="#b84a27" stroke-width="2"/>
      <rect x="204" y="154" width="126" height="22" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><text x="212" y="169" fill="#1c1714" font-size="9.5">✓ Foldable Umbrella</text>
      <rect x="204" y="182" width="126" height="22" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><text x="212" y="197" fill="#655b50" font-size="9.5">○ Windproof Jacket</text>
    </svg>
  </div>
</div>

<!-- 今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。 -->

---

<div class="kicker">00 · Monograph Contents</div>

# 今天要讲清的三件事

<div class="split-4-8" style="margin-top:12px;">
  <div class="card accent" style="display:flex;flex-direction:column;justify-content:space-between;">
    <div>
      <span class="badge">EDITORIAL THESIS</span>
      <p style="font-size:16.5px;font-weight:600;margin:12px 0 0;line-height:1.5;">
        最精彩之处不是炫酷卡片，而是克制的工程取舍：在表达力、Token 效率、流式首屏速度与移动端原生体验四者间同时拿到高分。
      </p>
    </div>
    <div style="font-size:11.5px;font-family:'JetBrains Mono',monospace;color:#655b50;border-top:1px solid #e6ddd0;padding-top:10px;">
      信源：Andrew Chen &amp; Ethan Kay<br/>实测：codex-261221172020-b2ab1e
    </div>
  </div>
  <div class="toc-list">
    <div class="toc-row">
      <div class="num">01</div>
      <div>
        <h3>Intelligent UI 是什么：Content + Interface 一体化</h3>
        <p style="font-size:14.5px;margin:0;color:#52483e;">模型为何以及如何按需决策（Judgment）：常规问答保持纯文本，比较、测算、配置任务合成内联微应用。</p>
      </div>
    </div>
    <div class="toc-row">
      <div class="num" style="color:#1f5a60;">02</div>
      <div>
        <h3>从模型输出到原生可交互界面：四阶段端到端流水线</h3>
        <p style="font-size:14.5px;margin:0;color:#52483e;">受限 MDX/JSX 语法、服务端增量 AST 编译、客户端隔离沙箱、原生渲染器与 Codex 降本实践。</p>
      </div>
    </div>
    <div class="toc-row">
      <div class="num">03</div>
      <div>
        <h3>相对传统方案好在哪里：四维横评与本地 Codex 实测</h3>
        <p style="font-size:14.5px;margin:0;color:#52483e;">对比 Markdown、预置卡片 JSON 与 Raw HTML，用真实生成的字符/Token 数据与多状态快照说话。</p>
      </div>
    </div>
  </div>
</div>

<!-- 文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在表达力、Token 效率、流式速度和移动端原生质感四个维度同时拿到高分。 -->

---

<div class="kicker">Part 1 · Definition</div>

# Intelligent UI 是什么？

<div class="grid-2" style="align-items:center;">
  <div>
    <svg viewBox="0 0 430 230" width="100%" height="215">
      <rect x="4" y="8" width="190" height="214" rx="8" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.3"/><text x="16" y="29" fill="#655b50" font-size="9" font-family="monospace" font-weight="700">STATIC MARKDOWN</text>
      <text x="16" y="49" fill="#1c1714" font-size="11.5" font-weight="700">简单问答保持静态文本</text>
      <rect x="16" y="63" width="154" height="5.5" rx="2" fill="#b8aea0"/><rect x="16" y="76" width="132" height="5.5" rx="2" fill="#ddd3c4"/><rect x="16" y="89" width="144" height="5.5" rx="2" fill="#ddd3c4"/>
      <rect x="16" y="114" width="166" height="90" rx="6" fill="#faf6ee" stroke="#ddd3c4"/><text x="26" y="135" fill="#b84a27" font-size="9.5" font-family="monospace" font-weight="700">Judgment Filter:</text>
      <text x="26" y="155" fill="#4f463d" font-size="10.5">无需交互时不硬塞卡片，</text><text x="26" y="173" fill="#4f463d" font-size="10.5">保持对话流高信噪比。</text>
      <line x1="200" y1="115" x2="228" y2="115" stroke="#b84a27" stroke-width="1.8"/>
      <rect x="234" y="8" width="192" height="214" rx="8" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.5"/><text x="248" y="29" fill="#1f5a60" font-size="9" font-family="monospace" font-weight="700">CONTENT + INTERFACE</text>
      <text x="248" y="49" fill="#1c1714" font-size="11.5" font-weight="700">复杂查询合成原生微应用</text><rect x="248" y="63" width="142" height="5.5" rx="2" fill="#9dc0c3"/>
      <rect x="248" y="82" width="164" height="122" rx="6" fill="#fffdf8" stroke="#1f5a60"/>
      <rect x="258" y="95" width="68" height="24" rx="4" fill="#faf6ee" stroke="#b84a27"/><text x="266" y="111" fill="#1c1714" font-size="10" font-family="monospace" font-weight="700">TK 18°C</text>
      <rect x="332" y="95" width="68" height="24" rx="4" fill="#faf6ee" stroke="#ddd3c4"/><text x="342" y="111" fill="#655b50" font-size="10" font-family="monospace">SF 15°C</text>
      <line x1="260" y1="138" x2="398" y2="138" stroke="#ddd3c4" stroke-width="4" stroke-linecap="round"/><circle cx="346" cy="138" r="5.5" fill="#1f5a60"/>
      <rect x="258" y="158" width="144" height="30" rx="5" fill="#1f5a60"/><text x="272" y="177" fill="#ffffff" font-size="10" font-family="monospace">Instant Local State</text>
    </svg>
  </div>
  <div style="display:flex;flex-direction:column;gap:10px;">
    <p style="font-size:16px;margin:0 0 4px;">让模型在单条回答中<strong>按需决策</strong>：常规解释写 Markdown；遇到比较、测算、配置任务时合成专属原生微界面。</p>
    <div class="card accent">
      <h3>01 · 表达与界面一体化</h3>
      <p style="font-size:14px;margin:0;">不仅决定“说什么”，还实时组合滑块、表格、并排对比与动态清单。</p>
    </div>
    <div class="card teal">
      <h3>02 · 按需触发（Model Judgment）</h3>
      <p style="font-size:14px;margin:0;">拒绝每条消息都强塞卡片，守护对话阅读节奏是后训练核心目标。</p>
    </div>
    <div class="card">
      <h3>03 · 内联气泡且跨端原生</h3>
      <p style="font-size:14px;margin:0;">直接嵌入聊天气泡，共享设计系统默认值并原生响应各平台手势。</p>
    </div>
  </div>
</div>

<!-- 过去的 ChatGPT 只能输出文字表格，或硬编码几张天气/股票卡片。Intelligent UI 把选组件、搭布局、连状态交给了模型，把视觉默认值和安全边界留在系统里。 -->

---

<div class="kicker">Part 1 · Response Format</div>

# 核心格式：为什么是 Markdown + JSX + 轻量 JS？

<div class="grid-2">
  <div>
    <h3>OpenAI 代表示例 · Cookie Stand Calculator</h3>

```jsx
## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: ${n * 2}

<button onClick={() => setN(n + 1)}>
  Sell a cookie
</button>
```

  <p style="font-size:13.5px;color:#655b50;margin-top:8px;">复用预训练语料最熟悉的 MDX / React 语义，免去从零训练陌生私有协议的对齐损耗。</p>
  </div>
  <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
    <span class="badge">CONSTRAINT ARCHITECTURE · 约束的三重收益</span>
    <div style="border-left:3px solid #b84a27;padding-left:12px;margin-top:8px;">
      <h3>受限语义原语取代任意 HTML/CSS</h3>
      <p style="margin:0;font-size:14.5px;">输出 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>，剥离 <code>&lt;div style="..."&gt;</code> 噪音。</p>
    </div>
    <div style="border-left:3px solid #1f5a60;padding-left:12px;margin-top:8px;">
      <h3>宿主设计系统托管美观默认值</h3>
      <p style="margin:0;font-size:14.5px;">排版、主题与无障碍对比度统一由平台兜底，跨会话体验高度一致。</p>
    </div>
    <div style="border-left:3px solid #8a7e72;padding-left:12px;margin-top:8px;">
      <h3>训练预算聚焦 Judgment</h3>
      <p style="margin:0;font-size:14.5px;">模型无需纠结像素细节，专注“何时出 UI、怎样组织信息最好懂”。</p>
    </div>
  </div>
</div>

<!-- 限制模型的自由度反而提升了输出质量和稳定性。就像给前端工程师一套成熟的设计系统，大家才能专注业务交互而不是调 margin。 -->

---

<div class="kicker">Part 2 · End-to-End Pipeline</div>

# 一条回答怎样从模型输出变成可交互界面？

<svg viewBox="0 0 880 42" width="100%" height="38" style="margin:4px 0 6px;">
  <line x1="95" y1="21" x2="785" y2="21" stroke="#c9bead" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="95" cy="21" r="7" fill="#b84a27"/><circle cx="325" cy="21" r="7" fill="#1f5a60"/>
  <circle cx="555" cy="21" r="7" fill="#b84a27"/><circle cx="785" cy="21" r="7" fill="#1f5a60"/>
</svg>

<div class="grid-4">
  <div class="card accent">
    <span class="badge">STAGE 01</span>
    <h3 style="margin-top:8px;">Model Output</h3>
    <p style="font-size:14px;margin:0;">流式输出 Markdown + 受限 JSX 原语 + 轻量 <code>useState</code> 状态逻辑。</p>
  </div>
  <div class="card teal">
    <span class="badge teal">STAGE 02</span>
    <h3 style="margin-top:8px;">Server Compiler</h3>
    <p style="font-size:14px;margin:0;">边收 token 边做增量 AST/IR 编译，校验白名单并下发 JS + JSON。</p>
  </div>
  <div class="card accent">
    <span class="badge">STAGE 03</span>
    <h3 style="margin-top:8px;">Client Sandbox</h3>
    <p style="font-size:14px;margin:0;">隔离沙箱执行本地状态与事件回调，所有微交互零 LLM 往返延迟。</p>
  </div>
  <div class="card teal">
    <span class="badge teal">STAGE 04</span>
    <h3 style="margin-top:8px;">Native Renderer</h3>
    <p style="font-size:14px;margin:0;">映射至 Web / iOS / Android 原生组件，彻底告别移动端 WebView。</p>
  </div>
</div>

<!-- 用户不需要等所有 token 输出完才看到界面，也不用每点一次按钮就再请求一次大模型。 -->

---

<div class="kicker">Part 2 · Deep Dive ①</div>

# 服务端流式编译器与渐进渲染

<svg viewBox="0 0 860 128" width="100%" height="122" style="margin-bottom:8px;">
  <rect x="2" y="2" width="856" height="124" rx="8" fill="#fffdf8" stroke="#ddd3c4"/><text x="20" y="23" fill="#655b50" font-size="9.5" font-family="monospace" font-weight="700">TIME-TO-INTERACTIVE TIMELINE · RAW HTML BLOCKING VS. INCREMENTAL AST PATCHING</text>
  <text x="20" y="54" fill="#b84a27" font-size="11" font-family="monospace" font-weight="700">Raw HTML</text>
  <rect x="136" y="39" width="510" height="22" rx="4" fill="#f9ece6" stroke="#b84a27" stroke-dasharray="4 3"/><text x="150" y="54" fill="#8c3519" font-size="10" font-family="monospace">Blocked until &lt;/style&gt; + DOM + &lt;/script&gt; close</text>
  <rect x="654" y="39" width="184" height="22" rx="4" fill="#b84a27"/><text x="670" y="54" fill="#ffffff" font-size="10" font-family="monospace">Late Mount &amp; Hydrate</text>
  <text x="20" y="98" fill="#1f5a60" font-size="11" font-family="monospace" font-weight="700">Intelligent UI</text>
  <rect x="136" y="83" width="168" height="22" rx="4" fill="#e2eff0" stroke="#1f5a60"/><text x="150" y="98" fill="#1f5a60" font-size="10" font-family="monospace">Subtree 1 Compiled</text>
  <rect x="312" y="83" width="174" height="22" rx="4" fill="#1f5a60"/><text x="326" y="98" fill="#ffffff" font-size="10" font-family="monospace">Slider Interactive ✓</text>
  <rect x="494" y="83" width="174" height="22" rx="4" fill="#1f5a60"/><text x="508" y="98" fill="#ffffff" font-size="10" font-family="monospace">Checklist Patched ✓</text>
  <rect x="676" y="83" width="162" height="22" rx="4" fill="#211c18"/><text x="692" y="98" fill="#ffffff" font-size="10" font-family="monospace">Stream Finalized</text>
</svg>

<div class="grid-2">
  <div class="card accent">
    <span class="badge">传统阻塞路径 · RAW HTML</span>
    <p style="font-size:14.5px;margin:8px 0 0;">必须等待 <code>&lt;style&gt;</code>、标签与 <code>&lt;script&gt;</code> 完整闭合；未闭合片段极易报错或闪烁，真正可交互时刻严重滞后。</p>
  </div>
  <div class="card teal">
    <span class="badge teal">增量编译网关 · INTELLIGENT UI</span>
    <p style="font-size:14.5px;margin:8px 0 0;">容忍中间语法态，将合法子树提前编译为 <strong>JS 程序 + 结构化 JSON</strong> 并校验白名单；回答未结束控件已可点击。</p>
  </div>
</div>

<!-- 服务端编译器扮演了安全网关与格式翻译官的双重角色，把不稳定的模型文本流变成确定性的 UI 树。 -->

---

<div class="kicker">Part 2 · Deep Dive ②</div>

# 客户端沙箱、安全红队与平台原生渲染

<div class="grid-2" style="align-items:center;">
  <div>
    <svg viewBox="0 0 420 225" width="100%" height="210">
      <rect x="4" y="4" width="412" height="217" rx="8" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.3"/><text x="18" y="24" fill="#655b50" font-size="9" font-family="monospace" font-weight="700">FIG 03 · SANDBOX PERIMETER &amp; NATIVE BRIDGE</text>
      <rect x="18" y="36" width="234" height="170" rx="6" fill="#faf6ee" stroke="#b84a27" stroke-dasharray="5 3"/><text x="30" y="54" fill="#b84a27" font-size="9.5" font-family="monospace" font-weight="700">ISOLATED CLIENT SANDBOX</text>
      <rect x="30" y="64" width="210" height="62" rx="5" fill="#fffdf8" stroke="#ddd3c4"/><text x="40" y="83" fill="#1c1714" font-size="11" font-weight="700">Local State Runtime</text>
      <text x="40" y="100" fill="#1f5a60" font-size="9.5" font-family="monospace">useState · event callbacks</text><text x="40" y="115" fill="#655b50" font-size="9" font-family="monospace">No network · No host tokens</text>
      <rect x="30" y="136" width="210" height="56" rx="5" fill="#f9ece6" stroke="#b84a27"/><text x="40" y="155" fill="#b84a27" font-size="9.5" font-family="monospace" font-weight="700">AUTOMATED RED-TEAMING</text><text x="40" y="174" fill="#2d2620" font-size="10">持续模拟注入与合成数据外泄</text>
      <line x1="252" y1="110" x2="280" y2="110" stroke="#1f5a60" stroke-width="1.8"/>
      <rect x="284" y="36" width="116" height="170" rx="6" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.4"/><text x="296" y="54" fill="#1f5a60" font-size="9.5" font-family="monospace" font-weight="700">NATIVE UI</text>
      <rect x="296" y="66" width="92" height="34" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><text x="308" y="87" fill="#1c1714" font-size="10.5" font-weight="700">Web React</text>
      <rect x="296" y="110" width="92" height="34" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><text x="308" y="131" fill="#1c1714" font-size="10.5" font-weight="700">iOS Native</text>
      <rect x="296" y="154" width="92" height="34" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><text x="308" y="175" fill="#1c1714" font-size="10.5" font-weight="700">Android</text>
    </svg>
  </div>
  <div style="display:flex;flex-direction:column;gap:10px;">
    <div class="card teal">
      <h3>零 LLM 往返本地交互</h3>
      <p style="font-size:14.5px;margin:0;">单位换算、滑块筛选与勾选清单在客户端沙箱即时完成，毫秒级响应。</p>
    </div>
    <div class="card accent">
      <h3>最小 API 暴露 + 自动化红队</h3>
      <p style="font-size:14.5px;margin:0;">隔离执行环境并收窄 API；自动化红队持续验证 Prompt Injection 与外泄防护。</p>
    </div>
    <div class="card teal">
      <h3>彻底放弃移动端 WebView</h3>
      <p style="font-size:14.5px;margin:0;">告别“聊天框嵌网页”的滚动割裂与崩溃风险，直接桥接各平台原生组件。</p>
    </div>
  </div>
</div>

<!-- 只要允许模型生成带逻辑的代码，安全就是一票否决项。OpenAI 的解法是受限沙箱 + 自动化红队演练。 -->

---

<div class="kicker">Part 2 · Deep Dive ③</div>

# 工程实战：Codex 将服务端 CPU 开销压回个位数

<div class="grid-2" style="align-items:center;margin-top:12px;">
  <div>
    <svg viewBox="0 0 430 210" width="100%" height="198">
      <rect x="4" y="4" width="422" height="202" rx="8" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.3"/><text x="20" y="25" fill="#655b50" font-size="9" font-family="monospace" font-weight="700">SERVER CPU OVERHEAD · BEFORE VS. AFTER CODEX PROFILING</text>
      <line x1="30" y1="170" x2="400" y2="170" stroke="#8a7e72" stroke-width="1.3"/>
      <rect x="56" y="50" width="108" height="120" rx="5" fill="#f9ece6" stroke="#b84a27" stroke-width="1.5"/><text x="110" y="86" text-anchor="middle" fill="#b84a27" font-size="22" font-weight="700" font-family="Georgia,serif">&gt;+100%</text>
      <text x="110" y="106" text-anchor="middle" fill="#7c2d12" font-size="10">早期压测开销翻倍</text><text x="110" y="190" text-anchor="middle" fill="#655b50" font-size="9.5" font-family="monospace">Early Load Test</text>
      <path d="M174 90 C216 90, 224 140, 264 146" fill="none" stroke="#1f5a60" stroke-width="2.2"/><rect x="178" y="60" width="96" height="20" rx="10" fill="#1f5a60"/><text x="226" y="73.5" text-anchor="middle" fill="#ffffff" font-size="9" font-family="monospace">Codex 剖析优化</text>
      <rect x="274" y="150" width="108" height="20" rx="4" fill="#e2eff0" stroke="#1f5a60" stroke-width="1.5"/><text x="328" y="138" text-anchor="middle" fill="#1f5a60" font-size="20" font-weight="700" font-family="Georgia,serif">低个位数%</text>
      <text x="328" y="190" text-anchor="middle" fill="#655b50" font-size="9.5" font-family="monospace">Global Launch</text>
    </svg>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;">
    <div class="card accent">
      <span class="badge">上线前算力拦路虎</span>
      <p style="font-size:15px;margin:8px 0 0;">高并发压测下，流式 AST 解析与动态编译一度让<strong>服务端 CPU 使用率翻倍（&gt;+100%）</strong>。</p>
    </div>
    <div class="card teal">
      <span class="badge teal">AI 工程加速 AI 基建</span>
      <p style="font-size:15px;margin:8px 0 0;">团队借助 <strong>Codex</strong> 定向剖析热点路径，在<strong>数天内</strong>落地数十项编译与缓存微优化，将额外开销压回<strong>低个位数%</strong>。</p>
    </div>
  </div>
</div>

<!-- 这是一个非常值得工程团队借鉴的真实数据：先用真实压测暴露瓶颈，再借助 Codex 做定向剖析与数十项优化。 -->

---

<div class="kicker">Part 3 · Comparison</div>

# 四维横评：为什么不是 Markdown / HTML / 预置卡片？

<p class="lead">统一锚点：对比东京 vs 旧金山 5 天天气、计算温差、°C/°F 切换与 1–5 天动态行李清单</p>

<table>
  <thead>
    <tr><th>方案</th><th>定制对比能力</th><th>Token 效率</th><th>端侧本地交互</th><th>流式渐进体验</th><th>移动端原生质感</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Markdown</strong></td><td>仅静态文本/表格</td><td>极高</td><td><span class="tag-no">静态无交互</span></td><td><span class="tag-ok">流式友好</span></td><td>高（原生文本）</td></tr>
    <tr><td><strong>Prebuilt Card JSON</strong></td><td>低（堆两张单城卡）</td><td>高</td><td>受限于固定 Schema</td><td><span class="tag-ok">结构友好</span></td><td>极高（固定卡片）</td></tr>
    <tr><td><strong>Raw HTML + CSS + JS</strong></td><td>极高（任意 DOM）</td><td>低（样板膨胀）</td><td><span class="tag-ok">脚本交互</span></td><td><span class="tag-no">需等闭合</span></td><td>低（WebView 割裂）</td></tr>
    <tr class="hl"><td><strong>Intelligent UI</strong></td><td><strong>高（原语组合）</strong></td><td><strong>较高（省 30.2%）</strong></td><td><span class="tag-ok">沙箱零往返</span></td><td><span class="tag-ok">增量编译</span></td><td><strong>高（映射原生组件）</strong></td></tr>
  </tbody>
</table>

<!-- 没有哪一种旧方案能同时满足表达力、效率、原生质感与安全边界，这才是 OpenAI 自建编译与运行时栈的根本原因。 -->

---

<div class="kicker">Part 3 · Codex Benchmark</div>

# 本地 Codex CLI 四态真实对比实验

<p style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#655b50;margin:0 0 10px;">
cospan → codex · model=gpt-6.2-sol · effort=high · readonly · 177.5s · Job codex-261221172020-b2ab1e
</p>

<div class="split-7-5" style="align-items:stretch;">
  <div>
    <table>
      <thead><tr><th>格式</th><th style="text-align:right;">Chars</th><th style="text-align:right;">Lines</th><th style="text-align:right;">~Tokens*</th><th>交互与对比</th></tr></thead>
      <tbody>
        <tr><td>Markdown</td><td style="text-align:right;">1,940</td><td style="text-align:right;">52</td><td style="text-align:right;">~485</td><td><span class="tag-no">静态表格</span></td></tr>
        <tr><td>Prebuilt Card JSON</td><td style="text-align:right;">2,407</td><td style="text-align:right;">106</td><td style="text-align:right;">~602</td><td><span class="tag-no">无温差/清单</span></td></tr>
        <tr><td>Raw HTML + CSS + JS</td><td style="text-align:right;color:#b84a27;font-weight:700;">9,786</td><td style="text-align:right;">185</td><td style="text-align:right;color:#b84a27;font-weight:700;">~2,447</td><td>WebView 膨胀</td></tr>
        <tr class="hl"><td>Intelligent UI</td><td style="text-align:right;color:#1f5a60;">6,827</td><td style="text-align:right;">191</td><td style="text-align:right;color:#1f5a60;">~1,707</td><td><span class="tag-ok">零往返 + 原生</span></td></tr>
      </tbody>
    </table>
  </div>
  <div class="card teal" style="display:flex;flex-direction:column;justify-content:space-between;">
    <div>
      <span class="badge teal">KEY FINDING</span>
      <div class="num" style="color:#1f5a60;font-size:40px;margin:8px 0 4px;">-30.2%</div>
      <p style="font-size:13.5px;margin:0;">同等实现单位切换、行程滑块与动态勾选清单，比 Raw HTML 节省近三成字符与估算 Token。</p>
    </div>
    <p style="font-size:11.5px;color:#655b50;margin:10px 0 0;font-family:'JetBrains Mono',monospace;">*approxTokens = Math.ceil(chars / 4)</p>
  </div>
</div>

<!-- 这不是拍脑袋编的表格，而是我们刚刚用 cospan 调本地 Codex CLI 跑出来的真实输出。Intelligent UI 比 Raw HTML 省掉了约 30.2% 的字符与估算 Token。 -->

---

<div class="kicker">Part 3 · Real Code Excerpts</div>

# Token 都花在了哪里？三份原始片段对照

<div class="grid-3">
  <div class="card accent">
    <h3>01 · Raw HTML（手写 CSS 样板）</h3>

```html
<style>
#weather-compare { max-width:900px; }
.summary { display:grid; gap:12px; }
@media (max-width:540px) { ... }
</style>
```
  </div>
  <div class="card">
    <h3>02 · Card JSON（两张单城卡）</h3>

```json
{
  "cards": [
    { "type": "weather_forecast",
      "data": { "city": "Tokyo" } },
    { "type": "weather_forecast",
      "data": { "city": "SF" } }
  ]
}
```
  </div>
  <div class="card teal">
    <h3>03 · Intelligent UI（语义原语）</h3>

```jsx
const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);

<Slider value={days} min={1} max={5} />
<Checklist items={packingItems} />
```
  </div>
</div>

<!-- Raw HTML 把大量 Token 浪费在 CSS 像素和 DOM 胶水上；Prebuilt Card 锁死在固定 schema 里；Intelligent UI 把每一行都留给了语义与交互。 -->

---

<div class="kicker">Multi-State Snapshot · Marp Static &amp; PPTX Edition</div>

# 双状态可视化快照：Tokyo vs. San Francisco

<div class="grid-2">
  <div class="card accent">
    <span class="badge">状态 A · 3 天窗口 / °C</span>
    <table style="margin-top:8px;font-size:13.5px;">
      <thead><tr><th>Day</th><th>Tokyo</th><th>SF</th><th>Hi Δ</th></tr></thead>
      <tbody>
        <tr><td>Mon</td><td>18°C / 11°C</td><td>15°C / 9°C</td><td>+3°C</td></tr>
        <tr><td>Tue</td><td>20°C / 12°C</td><td>14°C / 9°C</td><td>+6°C</td></tr>
        <tr><td>Wed</td><td>17°C / 10°C (Rain)</td><td>16°C / 10°C</td><td>+1°C</td></tr>
      </tbody>
    </table>
    <p style="font-size:13.5px;margin:8px 0 0;">平均高出 <strong>+3.3°C</strong> · 清单联动：折叠伞、防风薄外套、上衣 × 3</p>
  </div>
  <div class="card teal">
    <span class="badge teal">状态 B · 5 天窗口 / °F</span>
    <table style="margin-top:8px;font-size:13.5px;">
      <thead><tr><th>Day</th><th>Tokyo</th><th>SF</th><th>Hi Δ</th></tr></thead>
      <tbody>
        <tr><td>Mon–Wed</td><td>64–68°F</td><td>57–61°F</td><td>+2–11°F</td></tr>
        <tr><td>Thu</td><td>66°F / 54°F</td><td>63°F / 52°F</td><td>+3°F</td></tr>
        <tr><td>Fri</td><td>70°F / 55°F</td><td>61°F / 50°F</td><td>+9°F</td></tr>
      </tbody>
    </table>
    <p style="font-size:13.5px;margin:8px 0 0;">平均高出 <strong>+6.1°F</strong> · 清单联动：折叠伞、防风薄外套、步行鞋 + 上衣 × 5</p>
  </div>
</div>

<p style="font-size:13px;color:#655b50;margin-top:12px;">
注：Marp 专注纯净排版与可编辑 <code>.pptx</code> 交付；实时交互沙箱请访问 <a class="portal-link" href="/slidev/">/slidev/</a>、<a class="portal-link" href="/animotion/">/animotion/</a> 或 <a class="portal-link" href="/react-mdx/">/react-mdx/</a>。
</p>

<!-- 这一页也直观体现了 Marp 的定位边界：排版精致、可直接导出可编辑 PPTX，但如果需要在幻灯片里现场操作滑块和状态，建议选择 Slidev / Animotion / React+MDX。 -->

---

<div class="kicker">Summary &amp; Engineering Takeaways</div>

# 三条可落地的工程启示

<div class="split-5-7" style="margin-top:10px;">
  <div class="card accent" style="display:flex;flex-direction:column;justify-content:space-between;">
    <div class="num" style="font-size:38px;">01</div>
    <div>
      <h3 style="font-size:18px;">约束即生产力</h3>
      <p style="font-size:14.5px;margin:0;">受限语义原语 + 高质量默认设计系统，远比自由写 CSS 更省 Token（实测 -30.2%）、更稳定，让模型专注 Judgment。</p>
    </div>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;">
    <div class="card teal" style="display:flex;gap:14px;align-items:flex-start;">
      <div class="num" style="color:#1f5a60;font-size:26px;">02</div>
      <div>
        <h3>把微交互留在端侧隔离沙箱</h3>
        <p style="font-size:14px;margin:0;">模型负责生成结构与规则，点击与换算交给沙箱本地状态，实现零 LLM 往返延迟。</p>
      </div>
    </div>
    <div class="card" style="display:flex;gap:14px;align-items:flex-start;">
      <div class="num" style="font-size:26px;">03</div>
      <div>
        <h3>按业务复杂度渐进演进</h3>
        <p style="font-size:14px;margin:0;">先从 Markdown / MDX 卡片起步；当定制查询与移动端原生诉求爆发时再补增量编译器与红队沙箱。</p>
      </div>
    </div>
  </div>
</div>

<div style="margin-top:22px;border-top:1px solid #ddd3c4;padding-top:14px;display:flex;justify-content:space-between;align-items:center;">
  <strong style="font-family:'Fraunces','Newsreader',Georgia,serif;font-size:26px;">Q &amp; A · <em style="color:#b84a27;font-weight:500;">Thank You!</em></strong>
  <a class="portal-link" href="/">← 返回对比门户下载 intelligent-ui.pptx 或切换框架</a>
</div>

<!-- 总结三条可落地启示，并邀请大家通过根对比门户体验其他三套框架与下载本份 Marp 导出的 PPTX。 -->
