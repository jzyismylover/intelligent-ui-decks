---
marp: true
theme: editorial
title: How OpenAI Built Intelligent UI
paginate: true
size: 16:9
header: 'OPENAI INTELLIGENT UI · ENGINEERING TALK'
footer: 'Marp Warm Monograph Edition · HTML & Editable PPTX'
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="split-7-5">
<div>
<div class="eyebrow">TECH TALK · OPENAI ENGINEERING · CODEX BENCHMARK</div>
<h1>How OpenAI Built<br/><em style="color:#b84a27;font-weight:500;">Intelligent UI</em></h1>
<p style="font-size:17px;color:#4f463d;margin:0 0 18px;">当 AI 回复不再只是 Markdown：ChatGPT 如何动态生成原生交互界面</p>
<div class="anchor-row">
<div class="anchor-item"><strong>01 为什么要做</strong>三条老路的坑</div>
<div class="anchor-item"><strong style="color:#1f5a60;">02 差多少</strong>同题四态实测</div>
<div class="anchor-item"><strong>03 怎么跑</strong>三层架构与流式细节</div>
</div>
<div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace;font-size:11px;color:#655b50;">
<span>Ref: Andrew Chen &amp; Ethan Kay · Job codex-261221172020-b2ab1e</span>
<a class="portal-link" href="/">← 返回对比门户</a>
</div>
</div>
<div>
<svg viewBox="0 0 380 280" width="100%" height="268">
<rect x="4" y="4" width="372" height="272" rx="10" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.5"/><rect x="4" y="4" width="372" height="5" fill="#b84a27"/>
<text x="18" y="28" fill="#b84a27" font-size="9.5" font-family="monospace" font-weight="700">FIG 01 · STREAMING MDX TO NATIVE MICRO-APP</text>
<rect x="18" y="44" width="148" height="92" rx="6" fill="#211c18"/><text x="28" y="63" fill="#f5c2ab" font-size="9" font-family="monospace" font-weight="700">LLM · MDX + JSX</text>
<text x="28" y="83" fill="#f4efe8" font-size="9.2" font-family="monospace">const [u, setU] = 'C';</text><text x="28" y="100" fill="#9bd1d6" font-size="9.2" font-family="monospace">&lt;Slider max={5}/&gt;</text><text x="28" y="117" fill="#c4b8ab" font-size="9.2" font-family="monospace">&lt;Checklist items/&gt;</text>
<rect x="18" y="156" width="148" height="96" rx="6" fill="#faf6ee" stroke="#b84a27" stroke-width="1.2"/><text x="28" y="176" fill="#b84a27" font-size="9" font-family="monospace" font-weight="700">COMPILER + SANDBOX</text>
<text x="28" y="196" fill="#1c1714" font-size="10.5" font-weight="700">Incremental AST</text><text x="28" y="213" fill="#655b50" font-size="9" font-family="monospace">Whitelist · UI Tree JSON</text><text x="28" y="232" fill="#1f5a60" font-size="9.5" font-family="monospace" font-weight="700">0 LLM Round-Trips</text>
<line x1="92" y1="136" x2="92" y2="156" stroke="#b84a27" stroke-width="1.6" stroke-dasharray="3 2"/><line x1="166" y1="204" x2="196" y2="204" stroke="#1f5a60" stroke-width="2"/><polygon points="196,204 189,200 189,208" fill="#1f5a60"/>
<rect x="200" y="44" width="160" height="208" rx="8" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.5"/><text x="212" y="63" fill="#1f5a60" font-size="9" font-family="monospace" font-weight="700">NATIVE RENDERER</text>
<text x="212" y="84" fill="#1c1714" font-size="11.5" font-weight="700">Tokyo vs. SF · 5d</text>
<rect x="212" y="96" width="136" height="26" rx="5" fill="#fffdf8" stroke="#1f5a60"/><text x="220" y="113" fill="#1f5a60" font-size="9.5" font-family="monospace" font-weight="700">High Δ +3.4°C  [C|F]</text>
<line x1="214" y1="142" x2="344" y2="142" stroke="#d5cbbe" stroke-width="4" stroke-linecap="round"/><line x1="214" y1="142" x2="296" y2="142" stroke="#b84a27" stroke-width="4" stroke-linecap="round"/><circle cx="296" cy="142" r="5.5" fill="#fffdf8" stroke="#b84a27" stroke-width="2"/>
<rect x="212" y="162" width="136" height="24" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><path d="M220 174 l3 3 l5 -6" fill="none" stroke="#1f5a60" stroke-width="1.8"/><text x="233" y="178" fill="#1c1714" font-size="9.5">Compact umbrella</text>
<rect x="212" y="192" width="136" height="24" rx="4" fill="#fffdf8" stroke="#ddd3c4"/><rect x="220" y="200" width="8" height="8" rx="1.5" fill="none" stroke="#8a7e72" stroke-width="1.3"/><text x="233" y="208" fill="#4f463d" font-size="9.5">Windproof jacket</text>
<text x="212" y="236" fill="#655b50" font-size="8.5" font-family="monospace">Web · SwiftUI · Compose</text>
</svg>
</div>
</div>

<!-- 大家好，今天拆解 OpenAI 刚发的一篇工程文章《How we built Intelligent UI in ChatGPT》。咱们不喊空口号，直接按工程师关心的问题聊三件事：以前让 AI 画界面踩过哪些坑、同一道题四条路线实测到底差多少，以及 OpenAI 是怎么把一段还在流式吐字的代码安全变成原生可交互界面的。 -->

---

<div class="kicker">S02 · Talk Overview</div>

# 今天聊什么

<div class="split-4-8" style="margin-top:10px;">
<div class="card accent" style="display:flex;flex-direction:column;justify-content:space-between;">
<div><span class="badge">贯穿全场的真实提问</span><div class="prompt-bubble"><span class="prompt-meta">USER PROMPT</span>“帮我对比东京和旧金山未来 5 天天气、算温差，再做一个能切 °C/°F、按 1–5 天调整的行李清单。”</div><p style="font-size:13.5px;margin-top:12px;color:#4f463d;line-height:1.5;">接下来十几分钟，我们就拿这同一个问题，把四种方案的画面、Token 账单和底层工程细节全部摊开对比一遍。</p></div>
<div style="font-size:10.5px;font-family:'JetBrains Mono',monospace;color:#655b50;border-top:1px solid #e6ddd0;padding-top:9px;margin-top:10px;">来源：OpenAI 工程博客（2026-12-18）<br/>实测：Codex CLI Job codex-261221172020-b2ab1e</div>
</div>
<div class="toc-list">
<div class="toc-row"><div class="num">01</div><div><h3>为什么要做（S03–S04）</h3><p style="font-size:13.5px;color:#52483e;">三条老路各自的硬伤，以及 OpenAI 怎么用「Markdown + 受限组件 + useState」解开死结。</p></div></div>
<div class="toc-row"><div class="num" style="color:#1f5a60;">02</div><div><h3>差多少（S05–S06）</h3><p style="font-size:13.5px;color:#52483e;">同一道题四态渲染画面对照，顺便看清 Token 到底烧在了哪儿。</p></div></div>
<div class="toc-row"><div class="num">03</div><div><h3>怎么跑（S07–S12）</h3><p style="font-size:13.5px;color:#52483e;">服务端编译器、客户端沙箱、原生渲染器三层怎么配合，再拆开两个最棘手的流式边角。</p></div></div>
<div class="toc-row"><div class="num" style="color:#1f5a60;">04</div><div><h3>现场试玩与经验（S13–S14）</h3><p style="font-size:13.5px;color:#52483e;">边流边点验证状态保持和骨架占位，最后聊聊自己做 AI 产品能直接带走的三条经验。</p></div></div>
</div>
</div>

<!-- 平时看技术分享最怕概念飞来飞去没有锚点，所以我们先摆出一个谁都能看懂的生活问题：对比东京和旧金山未来 5 天天气、算温差、能切单位、还能按天数改行李清单。后面每一页我们都围着这道题转，讲完大家心里自然就有数了。 -->

---

<div class="kicker">S03 · Why Build This</div>

# 以前让 AI 画界面，三条老路各有硬伤

<p class="lead">大家问 AI 越来越不只是“查一个答案”，而是在做比较、算账、调滑块、勾清单——纯文字越来越憋屈。</p>

<svg viewBox="0 0 1120 220" width="100%" height="214" style="margin:2px 0 8px;">
<line x1="60" y1="30" x2="1060" y2="30" stroke="#c9bead" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="145" cy="30" r="8" fill="#8a7e72"/><circle cx="430" cy="30" r="8" fill="#1f5a60"/><circle cx="715" cy="30" r="8" fill="#b84a27"/><circle cx="990" cy="30" r="9" fill="#1f5a60"/>
<text x="145" y="16" text-anchor="middle" fill="#655b50" font-size="10.5" font-family="monospace" font-weight="700">老路 1 · 死表</text><text x="430" y="16" text-anchor="middle" fill="#1f5a60" font-size="10.5" font-family="monospace" font-weight="700">老路 2 · 写死卡片</text><text x="715" y="16" text-anchor="middle" fill="#b84a27" font-size="10.5" font-family="monospace" font-weight="700">老路 3 · 自由 HTML</text><text x="990" y="16" text-anchor="middle" fill="#1f5a60" font-size="10.5" font-family="monospace" font-weight="700">新路 · 拼起优点</text>
<rect x="20" y="50" width="250" height="162" rx="9" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.4"/><text x="36" y="76" fill="#1c1714" font-size="15" font-weight="700">1. Markdown 死表</text><text x="36" y="99" fill="#1f5a60" font-size="11.5" font-family="monospace">+ 吐字飞快 · 最省 Token</text><line x1="36" y1="112" x2="254" y2="112" stroke="#ebe3d6"/><text x="36" y="135" fill="#8c3519" font-size="12">- 永远静态、没法交互</text><text x="36" y="157" fill="#4f463d" font-size="11.5">想切 °F 或改 3 天行程</text><text x="36" y="175" fill="#4f463d" font-size="11.5">只能再发消息重问一遍</text>
<rect x="305" y="50" width="250" height="162" rx="9" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.4"/><text x="321" y="76" fill="#1c1714" font-size="15" font-weight="700">2. Prebuilt Cards 预置卡</text><text x="321" y="99" fill="#1f5a60" font-size="11.5" font-family="monospace">+ 长得精致 · 安全边界清</text><line x1="321" y1="112" x2="539" y2="112" stroke="#ebe3d6"/><text x="321" y="135" fill="#8c3519" font-size="12">- Schema 写死难组合</text><text x="321" y="157" fill="#4f463d" font-size="11.5">双城对比+温差+动态清单</text><text x="321" y="175" fill="#4f463d" font-size="11.5">只能硬塞两张单城天气卡</text>
<rect x="590" y="50" width="250" height="162" rx="9" fill="#fffaf5" stroke="#b84a27" stroke-width="1.5"/><text x="606" y="76" fill="#1c1714" font-size="15" font-weight="700">3. Raw HTML + CSS + JS</text><text x="606" y="99" fill="#1f5a60" font-size="11.5" font-family="monospace">+ 理论上什么都能画</text><line x1="606" y1="112" x2="824" y2="112" stroke="#f0d7cc"/><text x="606" y="135" fill="#8c3519" font-size="12">- 样式肥大、Token 暴涨</text><text x="606" y="157" fill="#4f463d" font-size="11.5">- 没吐完没法安全渲染</text><text x="606" y="175" fill="#4f463d" font-size="11.5">- 手机 WebView 割裂+风险</text>
<rect x="875" y="50" width="225" height="162" rx="9" fill="#f5fbfb" stroke="#1f5a60" stroke-width="2"/><text x="891" y="76" fill="#1f5a60" font-size="15" font-weight="700">Intelligent UI</text><text x="891" y="99" fill="#1f5a60" font-size="11.5" font-family="monospace">拼起优点 · 甩掉包袱</text><line x1="891" y1="112" x2="1084" y2="112" stroke="#c3dfe1"/><text x="891" y="136" fill="#1c1714" font-size="12" font-weight="700">Markdown + 受限组件</text><text x="891" y="157" fill="#4f463d" font-size="11.5">+ 沙箱本地 useState</text><text x="891" y="178" fill="#1f5a60" font-size="11.5" font-weight="700">流式 · 原生 · 省 30.2%</text>
</svg>

<div class="grid-3">
<div class="card compact"><h3>老路 1：没法动</h3><p style="font-size:13px;">换个单位或天数都要多等一轮模型回复，效率太低。</p></div>
<div class="card compact"><h3>老路 2：拼不动</h3><p style="font-size:13px;">不可能为每种组合问题提前硬写一种卡片 Schema。</p></div>
<div class="card compact accent"><h3>老路 3：太重太割裂</h3><p style="font-size:13px;">大半 Token 烧在 CSS 上，手机端还像硬嵌了个网页。</p></div>
</div>

<!-- 把过去几年的尝试摆出来，就能明白 OpenAI 为什么要大动干戈。Markdown 缺交互，预置卡片缺组合自由，Raw HTML 又太重、太慢、在手机上太像“聊天框里强行嵌了个网页”。三条老路各有硬伤，谁也没法同时搞定好用、省钱和原生质感。 -->

---

<div class="kicker">S04 · OpenAI Approach</div>

# OpenAI 的解法：Markdown + 受限组件 + useState

<div class="split-6-6" style="margin-top:8px;">
<div>
<span class="badge">OPENAI 示例 · COOKIE STAND CALCULATOR</span>

```jsx
## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: ${n * 2}

<button onClick={() => setN(n + 1)}>
  Sell a cookie
</button>
```

<div class="card compact" style="margin-top:10px;background:#f5fbfb;border-color:#b8d7da;"><p style="font-size:13px;"><strong>为什么选 MDX 风格：</strong>直接复用模型预训练最熟悉的 Markdown + React/JSX 写法，不用从头教一套陌生私有协议。</p></div>
</div>
<div class="stack-sm">
<div class="card accent compact"><h3>01 · 故意不让模型写 CSS</h3><p style="font-size:13px;">只能调用 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>、<code>&lt;Toggle&gt;</code>、<code>&lt;Checklist&gt;</code>，禁用任意 <code>div</code> 和内联样式。</p></div>
<div class="card teal compact"><h3>02 · 外观交给设计系统兜底</h3><p style="font-size:13px;">间距、颜色、暗黑模式和无障碍全由宿主设计系统默认托管，跨端自然统一。</p></div>
<div class="card compact"><h3>03 · 精力花在 Judgment 上</h3><p style="font-size:13px;">后训练不用天天猜圆角写几像素，专心判断<strong>什么时候该出界面、该选哪个组件</strong>。</p></div>
</div>
</div>

<!-- 很多人第一反应是“给模型更多自由会不会更好？”OpenAI 的实践刚好相反：限制自由反而让结果稳得多。不让模型写 CSS 看起来少了一项本事，其实是帮它甩掉了最容易出错、也最浪费 Token 的包袱，专心把数据结构和交互关系写对。 -->

---

<!-- _class: poster-slide -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="poster-head">
<div><div class="kicker">S05 · Side-by-Side Render</div><h1 style="margin:0;font-size:28px;">同一道题，四种方案长什么样？</h1></div>
<span class="badge teal">东京 vs 旧金山 5 天天气 · °C/°F · 1–5 天清单</span>
</div>

<div class="poster-frame"><img src="images/compare-quad.png" alt="Four-format visual comparison: Markdown, Prebuilt Card JSON, Raw HTML WebView, and Intelligent UI" /></div>

<div class="poster-strip">
<div class="strip-pill"><span class="tag-no">MD</span><span>规整死表，切不了单位</span></div>
<div class="strip-pill"><span class="tag-no">Card</span><span>两张单城卡，温差全丢</span></div>
<div class="strip-pill"><span class="tag-no">HTML</span><span>暗框里捅出白底 WebView</span></div>
<div class="strip-pill"><span class="tag-ok">I-UI</span><span>原生暗色融合 · 省 30.2%</span></div>
</div>

<!-- 聊数字之前先看图，体感最直接。大家特别盯一下左下角那张 Raw HTML——这就是用户在手机上最讨厌的“白底网页补丁感”。右下角 Intelligent UI 看起来之所以舒服，是因为它的颜色、间距、交互控件天生就和宿主设计系统是一套语言。 -->

---

<div class="kicker">S06 · Token Bill &amp; Source</div>

# 同样做交互，为什么省了 30.2% Token？

<p style="font-family:'JetBrains Mono',monospace;font-size:10.5px;color:#655b50;margin:0 0 8px;">Codex CLI Real Output · Job codex-261221172020-b2ab1e · cospan → codex · gpt-6.2-sol · effort=high · 177.5s</p>

<div class="split-4-8" style="grid-template-columns:1.72fr 0.68fr;gap:14px;align-items:stretch;">
<table>
<thead><tr><th>方案</th><th style="text-align:right;">Chars</th><th style="text-align:right;">Lines</th><th style="text-align:right;">Bytes</th><th style="text-align:right;">~Tok*</th><th>交互</th><th>定制</th><th>原生质感</th><th>流式</th></tr></thead>
<tbody>
<tr><td>Markdown</td><td style="text-align:right;">1,940</td><td style="text-align:right;">52</td><td style="text-align:right;">2,034</td><td style="text-align:right;">~485</td><td><span class="tag-no">无</span></td><td><span class="tag-ok">支持</span></td><td>高</td><td><span class="tag-ok">支持</span></td></tr>
<tr><td>Prebuilt Card JSON</td><td style="text-align:right;">2,407</td><td style="text-align:right;">106</td><td style="text-align:right;">2,407</td><td style="text-align:right;">~602</td><td><span class="tag-no">无</span></td><td><span class="tag-no">无</span></td><td>高</td><td><span class="tag-ok">支持</span></td></tr>
<tr><td>Raw HTML + CSS + JS</td><td style="text-align:right;color:#b84a27;font-weight:700;">9,786</td><td style="text-align:right;">185</td><td style="text-align:right;">9,822</td><td style="text-align:right;color:#b84a27;font-weight:700;">~2,447</td><td><span class="tag-ok">支持</span></td><td><span class="tag-ok">支持</span></td><td>低 (WebView)</td><td><span class="tag-no">阻塞</span></td></tr>
<tr class="hl"><td>Intelligent UI (MDX)</td><td style="text-align:right;color:#1f5a60;">6,827</td><td style="text-align:right;">191</td><td style="text-align:right;">6,871</td><td style="text-align:right;color:#1f5a60;">~1,707</td><td><span class="tag-ok">支持</span></td><td><span class="tag-ok">支持</span></td><td>高 (原生)</td><td><span class="tag-ok">支持</span></td></tr>
</tbody>
</table>
<div class="card teal compact" style="display:flex;flex-direction:column;justify-content:center;">
<span class="badge teal">VS RAW HTML</span>
<div class="num" style="color:#1f5a60;font-size:38px;margin:6px 0 3px;">-30.2%</div>
<p style="font-size:11.5px;">少用 2,959 chars / ~740 tok，同时保住交互与原生感。</p>
<p style="font-size:9.5px;color:#655b50;font-family:'JetBrains Mono',monospace;margin-top:5px;">*approxTokens = ceil(chars/4)</p>
</div>
</div>

<div class="grid-3" style="margin-top:10px;">
<div class="card compact accent"><h3>Raw HTML · 前 28 行都在写样式</h3><div class="mono-box">#weather-compare { max-width: 900px; }
#weather-compare .metric {
  background: #f3f6fa;
  border-radius: 10px;
}
@media (max-width: 540px) { ... }</div></div>
<div class="card compact"><h3>Prebuilt JSON · 两张单城孤立卡</h3><div class="mono-box">"cards": [
  { "type": "weather_forecast",
    "city": "Tokyo" },
  { "type": "weather_forecast",
    "city": "SF" }
]</div></div>
<div class="card compact teal"><h3>Intelligent UI · 直接写状态和组件</h3><div class="mono-box">const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);
&lt;Toggle value={unit} onChange={setUnit} /&gt;
&lt;Slider min={1} max={5} value={days} /&gt;
&lt;Checklist items={checklistItems} /&gt;</div></div>
</div>

<!-- 这组数据不是拍脑袋算的，是我们用本机 cospan -> codex 跑同一道题拿回来的原始输出（Job codex-261221172020-b2ab1e，gpt-6.2-sol，effort=high，耗时 177.5s）。把源码放在一起看特别清楚：Raw HTML 烧掉了差不多三成预算在样式规则和媒体查询里，Intelligent UI 把每一行都留给了真正的业务状态和组件关系。 -->

---

<div class="kicker">S07 · Three-Layer Flow</div>

# 一条回复怎么变成原生界面？三层协作链路

<p class="lead">往下走<strong>边吐字边出界面</strong>；往上走切单位、拖滑块全在本地完成，<strong>0 次模型往返</strong>。</p>

<svg viewBox="0 0 1120 278" width="100%" height="270" style="margin:2px 0 8px;">
<rect x="6" y="6" width="1108" height="266" rx="10" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.3"/>
<text x="26" y="30" fill="#b84a27" font-size="10.5" font-family="monospace" font-weight="700">DOWNLINK · STREAMING RENDER (TOKENS → NATIVE UI)</text>
<rect x="26" y="48" width="190" height="114" rx="8" fill="#211c18"/><text x="42" y="72" fill="#f5c2ab" font-size="10" font-family="monospace" font-weight="700">LLM OUTPUT</text><text x="42" y="96" fill="#f4efe8" font-size="13" font-weight="700">Token 流</text><text x="42" y="118" fill="#d0c6ba" font-size="10.5">Markdown + 受限组件</text><text x="42" y="137" fill="#9bd1d6" font-size="10" font-family="monospace">useState · props</text>
<line x1="216" y1="105" x2="262" y2="105" stroke="#b84a27" stroke-width="2.4"/><polygon points="262,105 253,100 253,110" fill="#b84a27"/>
<rect x="266" y="48" width="246" height="114" rx="8" fill="#fffaf5" stroke="#b84a27" stroke-width="1.8"/><text x="282" y="72" fill="#b84a27" font-size="10" font-family="monospace" font-weight="700">LAYER 01 · SERVER</text><text x="282" y="96" fill="#1c1714" font-size="14" font-weight="700">服务端流式编译器</text><text x="282" y="118" fill="#4f463d" font-size="10.5">补齐半截标签 · 白名单拦截</text><text x="282" y="137" fill="#8c3519" font-size="10" font-family="monospace">UI Tree JSON + Safe JS</text>
<line x1="512" y1="105" x2="558" y2="105" stroke="#b84a27" stroke-width="2.4"/><polygon points="558,105 549,100 549,110" fill="#b84a27"/>
<rect x="562" y="48" width="246" height="114" rx="8" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.8"/><text x="578" y="72" fill="#1f5a60" font-size="10" font-family="monospace" font-weight="700">LAYER 02 · CLIENT</text><text x="578" y="96" fill="#1c1714" font-size="14" font-weight="700">客户端沙箱运行时</text><text x="578" y="118" fill="#4f463d" font-size="10.5">隔离执行 · 本地状态引擎</text><text x="578" y="137" fill="#1f5a60" font-size="10" font-family="monospace">State Slots · Minimal API</text>
<line x1="808" y1="105" x2="854" y2="105" stroke="#1f5a60" stroke-width="2.4"/><polygon points="854,105 845,100 845,110" fill="#1f5a60"/>
<rect x="858" y="48" width="236" height="114" rx="8" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.8"/><text x="874" y="72" fill="#1f5a60" font-size="10" font-family="monospace" font-weight="700">LAYER 03 · PLATFORM</text><text x="874" y="96" fill="#1c1714" font-size="14" font-weight="700">平台原生渲染器</text><text x="874" y="118" fill="#4f463d" font-size="10.5">React · SwiftUI · Compose</text><text x="874" y="137" fill="#1f5a60" font-size="10" font-family="monospace">Design System · OTA</text>
<rect x="562" y="188" width="532" height="64" rx="8" fill="#eef6f6" stroke="#1f5a60" stroke-width="1.5" stroke-dasharray="5 3"/><text x="582" y="212" fill="#1f5a60" font-size="10.5" font-family="monospace" font-weight="700">UPLINK · LOCAL INTERACTION (0 LLM ROUND-TRIPS)</text><text x="582" y="234" fill="#1c1714" font-size="12">点击 / 拖动 → 沙箱执行 setState → 算出受影响节点 → 局部刷新原生画面</text>
<path d="M976 162 L976 188 M685 188 L685 162" stroke="#1f5a60" stroke-width="2" fill="none"/><polygon points="685,162 680,171 690,171" fill="#1f5a60"/>
<rect x="26" y="188" width="486" height="64" rx="8" fill="#faf6ee" stroke="#ddd3c4"/><text x="44" y="212" fill="#655b50" font-size="10" font-family="monospace" font-weight="700">WHY SPLIT</text><text x="44" y="234" fill="#2d2620" font-size="12">模型决定结构与关系  |  端侧沙箱毫秒级接管每次点击</text>
</svg>

<div class="grid-3">
<div class="card compact accent"><h3>① 首屏不等全文</h3><p style="font-size:12.5px;">刚吐出前半截就能先渲染，顺便提前预取图片和数据。</p></div>
<div class="card compact teal"><h3>② 点击毫秒级跟手</h3><p style="font-size:12.5px;">切 °C/°F 或拖滑块不碰大模型，手感跟原生 App 一样。</p></div>
<div class="card compact"><h3>③ 两道安全门</h3><p style="font-size:12.5px;">编译器白名单 + 沙箱最小权限，写歪了也不怕伤到宿主。</p></div>
</div>

<!-- 整套架构其实就两条路，记住就不会乱。往下走是流式管道，模型刚吐出前半段，用户就能看到前半截界面；往上走全是本地动作，切单位、拖滑块都在沙箱和原生层之间搞定，根本不会再跑一趟大模型，所以是毫秒级的响应。 -->

---

<div class="kicker">S08 · Layer 01 · Compiler</div>

# 第一关：服务端流式编译器

<div class="split-6-6" style="margin-top:8px;">
<div class="stack-sm">
<div class="card accent compact"><h3>1. 容错闭合半截 JSX</h3><p style="font-size:13px;">还没吐完 <code>&lt;/Card&gt;</code> 也能先安全补齐，不会一遇残缺语法就罢工。</p></div>
<div class="card compact"><h3>2. 白名单拦截</h3><p style="font-size:13px;">只放行登记过的组件和合法属性，陌生标签与危险 props 直接拦掉。</p></div>
<div class="card teal compact"><h3>3. 拆出双产物</h3><p style="font-size:13px;">同时输出跨端的 <strong>UI Tree JSON</strong> 和给沙箱跑的<strong>受限 JS</strong>。</p></div>
<div class="card compact"><h3>4. 异步预取抢跑</h3><p style="font-size:13px;">刚扫到图片或数据引用就提前拉取，少让用户干等空白。</p></div>
</div>
<div class="stack-sm">
<svg viewBox="0 0 480 232" width="100%" height="226">
<rect x="4" y="4" width="472" height="224" rx="9" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.4"/>
<text x="20" y="28" fill="#655b50" font-size="9.5" font-family="monospace" font-weight="700">SERVER CPU OVERHEAD · BEFORE VS. AFTER CODEX</text>
<line x1="34" y1="184" x2="446" y2="184" stroke="#8a7e72" stroke-width="1.4"/>
<rect x="44" y="54" width="118" height="130" rx="5" fill="#f9ece6" stroke="#b84a27" stroke-width="1.6"/>
<text x="103" y="96" text-anchor="middle" fill="#b84a27" font-size="25" font-weight="700" font-family="Georgia,serif">&gt;+100%</text>
<text x="103" y="118" text-anchor="middle" fill="#7c2d12" font-size="10.5">早期压测直接翻倍</text><text x="103" y="206" text-anchor="middle" fill="#655b50" font-size="10" font-family="monospace">Early Load Test</text>
<path d="M174 96 C222 96, 240 144, 298 152" fill="none" stroke="#1f5a60" stroke-width="2.4"/><polygon points="298,152 289,146 290,157" fill="#1f5a60"/>
<rect x="172" y="58" width="136" height="24" rx="12" fill="#1f5a60"/><text x="240" y="73.5" text-anchor="middle" fill="#ffffff" font-size="9" font-family="monospace" font-weight="600">Codex Agent Profiling</text>
<rect x="312" y="160" width="118" height="24" rx="4" fill="#e2eff0" stroke="#1f5a60" stroke-width="1.6"/>
<text x="371" y="146" text-anchor="middle" fill="#1f5a60" font-size="20" font-weight="700" font-family="Georgia,serif">低个位数%</text><text x="371" y="206" text-anchor="middle" fill="#655b50" font-size="10" font-family="monospace">Production Ready</text>
</svg>
<div class="card teal compact"><span class="badge teal">压测救场故事</span><p style="font-size:12.5px;margin-top:5px;">全量压测 CPU 飙高 <strong>&gt;+100%</strong>，团队并发派出多个 <strong>Codex Agent</strong> 加缓存、改增量 diff，最终压回低个位数百分比。</p></div>
</div>
</div>

<!-- 服务端编译器就像守在门口的安检员加翻译官，把模型随时可能写歪的字符流整理成干净稳定的结构。这里面最精彩的是压测故事：CPU 翻倍换谁都头疼，但 OpenAI 没把架构砍掉重来，而是让 Coding Agent 批量盯着性能热点一点点抠，几天就把成本压回了完全能接受的低个位数。 -->

---

<div class="kicker">S09 · Layer 02 · Sandbox</div>

# 第二关：客户端沙箱运行时

<div class="split-6-6" style="margin-top:8px;">
<svg viewBox="0 0 510 264" width="100%" height="252">
<rect x="4" y="4" width="502" height="256" rx="10" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.4"/>
<text x="20" y="27" fill="#655b50" font-size="9.5" font-family="monospace" font-weight="700">FIG 04 · ISOLATED SANDBOX &amp; AUTO RED-TEAM</text>
<rect x="20" y="42" width="300" height="200" rx="8" fill="#faf6ee" stroke="#b84a27" stroke-width="1.6" stroke-dasharray="6 4"/><text x="34" y="63" fill="#b84a27" font-size="10" font-family="monospace" font-weight="700">SANDBOX · 隔离小笼子</text>
<rect x="34" y="75" width="272" height="70" rx="6" fill="#fffdf8" stroke="#1f5a60" stroke-width="1.3"/><text x="46" y="96" fill="#1c1714" font-size="12" font-weight="700">轻量 Reconciler + 本地状态</text><text x="46" y="115" fill="#1f5a60" font-size="10" font-family="monospace">useState · event map · patch</text><text x="46" y="133" fill="#655b50" font-size="9.5" font-family="monospace">最小通信接口 · 0 次模型往返</text>
<rect x="34" y="158" width="272" height="70" rx="6" fill="#f9ece6" stroke="#b84a27" stroke-width="1.3"/><text x="46" y="179" fill="#b84a27" font-size="10" font-family="monospace" font-weight="700">AUTO RED-TEAMING</text><text x="46" y="199" fill="#2d2620" font-size="11">模拟提示注入 · 沙箱逃逸 · 数据外泄</text><text x="46" y="216" fill="#8c3519" font-size="9.5" font-family="monospace">抓到漏洞直接拦在上线前</text>
<line x1="320" y1="112" x2="352" y2="112" stroke="#1f5a60" stroke-width="2"/><polygon points="352,112 344,107 344,117" fill="#1f5a60"/>
<rect x="356" y="42" width="134" height="200" rx="8" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.4"/><text x="368" y="63" fill="#1f5a60" font-size="9.5" font-family="monospace" font-weight="700">统统拿不到</text>
<rect x="368" y="76" width="110" height="31" rx="4" fill="#fffdf8" stroke="#d5c6bf"/><text x="423" y="96" text-anchor="middle" fill="#8c3519" font-size="10" font-family="monospace">No DOM</text>
<rect x="368" y="114" width="110" height="31" rx="4" fill="#fffdf8" stroke="#d5c6bf"/><text x="423" y="134" text-anchor="middle" fill="#8c3519" font-size="10" font-family="monospace">No Cookie</text>
<rect x="368" y="152" width="110" height="31" rx="4" fill="#fffdf8" stroke="#d5c6bf"/><text x="423" y="172" text-anchor="middle" fill="#8c3519" font-size="10" font-family="monospace">No Storage</text>
<rect x="368" y="190" width="110" height="31" rx="4" fill="#fffdf8" stroke="#d5c6bf"/><text x="423" y="210" text-anchor="middle" fill="#8c3519" font-size="10" font-family="monospace">No Network</text>
</svg>
<div class="stack-sm" style="justify-content:center;">
<div class="card accent compact"><h3>把代码关进小笼子</h3><p style="font-size:13px;">宿主 DOM、Cookie、本地存储和任意外网请求统统拿不到，只留最小通信接口。</p></div>
<div class="card teal compact"><h3>本地 useState 零往返引擎</h3><p style="font-size:13px;">轻量 Reconciler 管着状态和事件，点击后只吐出差量补丁，<strong>0 次模型往返</strong>。</p></div>
<div class="card compact"><h3>上线前自动红队扫雷</h3><p style="font-size:13px;">自动模拟提示注入、沙箱逃逸、数据外泄三类攻击，抓到漏洞直接拦截。</p></div>
</div>
</div>

<!-- 只要放模型生成能执行的代码，安全就是底线问题。OpenAI 的态度非常务实：压根不指望模型“乖乖听话”，而是从机制上让它即使写坏了、或者被人诱导了，也没法碰宿主数据和外网，再加上自动红队不停撞墙测试，才敢推给海量用户。 -->

---

<div class="kicker">S10 · Layer 03 · Native UI</div>

# 第三关：为什么手机端坚决不用 WebView？

<div class="grid-2" style="margin-top:8px;align-items:stretch;">
<svg viewBox="0 0 510 250" width="100%" height="240">
<rect x="4" y="4" width="502" height="242" rx="10" fill="#fffdf8" stroke="#ddd3c4" stroke-width="1.4"/>
<text x="20" y="27" fill="#1f5a60" font-size="9.5" font-family="monospace" font-weight="700">ONE UI TREE → THREE NATIVE PLATFORMS</text>
<rect x="20" y="76" width="142" height="104" rx="8" fill="#211c18"/><text x="91" y="108" text-anchor="middle" fill="#9bd1d6" font-size="10" font-family="monospace" font-weight="700">SINGLE PAYLOAD</text><text x="91" y="132" text-anchor="middle" fill="#f4efe8" font-size="14" font-weight="700">UI Tree JSON</text><text x="91" y="155" text-anchor="middle" fill="#c4b8ab" font-size="9.5" font-family="monospace">支持 OTA 热更新</text>
<path d="M162 128 L208 66 M162 128 L208 128 M162 128 L208 190" stroke="#1f5a60" stroke-width="1.9" fill="none"/>
<rect x="210" y="42" width="174" height="48" rx="6" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.4"/><text x="224" y="64" fill="#1c1714" font-size="12.5" font-weight="700">React (Web)</text><text x="224" y="80" fill="#655b50" font-size="9.5" font-family="monospace">Design Tokens · ARIA</text>
<rect x="210" y="104" width="174" height="48" rx="6" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.4"/><text x="224" y="126" fill="#1c1714" font-size="12.5" font-weight="700">SwiftUI (iOS)</text><text x="224" y="142" fill="#655b50" font-size="9.5" font-family="monospace">Gesture · VoiceOver</text>
<rect x="210" y="166" width="174" height="48" rx="6" fill="#f5fbfb" stroke="#1f5a60" stroke-width="1.4"/><text x="224" y="188" fill="#1c1714" font-size="12.5" font-weight="700">Jetpack Compose</text><text x="224" y="204" fill="#655b50" font-size="9.5" font-family="monospace">Android · Dynamic Type</text>
<rect x="400" y="42" width="90" height="172" rx="6" fill="#faf6ee" stroke="#b84a27" stroke-dasharray="4 3"/><text x="445" y="86" text-anchor="middle" fill="#b84a27" font-size="9.5" font-family="monospace" font-weight="700">REPLACED</text><text x="445" y="114" text-anchor="middle" fill="#7c2d12" font-size="12" font-weight="700">WebView</text><line x1="410" y1="98" x2="480" y2="128" stroke="#b84a27" stroke-width="2"/><text x="445" y="152" text-anchor="middle" fill="#655b50" font-size="9">启动慢半拍</text><text x="445" y="168" text-anchor="middle" fill="#655b50" font-size="9">滚动发涩</text><text x="445" y="184" text-anchor="middle" fill="#655b50" font-size="9">吃内存闪退</text>
</svg>
<div class="stack-sm">
<div class="card accent compact"><h3>手机端 WebView 的真实痛点</h3><p style="font-size:13px;">• 启动慢，总比原生文字晚半拍<br/>• 嵌套滚动发涩，手势阻尼不像同一个 App<br/>• 吃内存，消息一多掉帧甚至闪退<br/>• 字体、暗黑模式和安全区总对不齐</p></div>
<div class="card teal compact"><h3>设计系统托管体验下限</h3><p style="font-size:13px;">暗黑模式、动态字号、读屏无障碍和触控热区一次做好，全端受益。</p></div>
<div class="card compact"><h3>OTA 热更新免全量发版</h3><p style="font-size:13px;">改组件样式或映射规则不用等商店审核，直接远程下发。</p></div>
</div>
</div>

<!-- 很多 Web 工程师都会问：“直接塞个 iframe 或 WebView 不是省事十倍吗？”如果只是做个内部 Demo 确实省事，但在 ChatGPT 这种每天打开几十次的应用里，WebView 的那半秒白屏和发涩的滚动一下就会暴露出来。用原生渲染器既顺滑，又能靠热更新保持迭代速度。 -->

---

<div class="kicker">S11 · Streaming Gotcha ①</div>

# 流式难题 ①：用户边看边点，状态怎么不被冲掉？

<div class="grid-2" style="margin-top:8px;">
<div class="snap-card streaming">
<div class="snap-top"><span class="snap-title">左：朴素重建（翻车现场）</span><span class="badge">状态丢失 · 重置回 °C</span></div>
<div style="font-size:11px;color:#cbd5e1;margin-bottom:8px;">① 用户刚点 °F、调到 3 天 → ② 新 Chunk 到达 → ③ 整树卸载重挂</div>
<div class="snap-kpis">
<div class="snap-kpi"><div class="lbl">CHUNK #1 · 用户已操作</div><div class="val" style="color:#f5c2ab;">°F · 3 天</div></div>
<div class="snap-kpi" style="border-color:#9a3e24;"><div class="lbl">CHUNK #2 · 整树重建后</div><div class="val" style="color:#f87171;">°C · 5 天</div></div>
</div>
<div class="skel-box" style="border-color:#9a3e24;background:#261b18;min-height:80px;">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-size:11px;color:#f5c2ab;">单位被 useState('C') 重置</span><span class="seg"><span class="reset">°C</span><span>°F</span></span></div>
<p style="font-size:11.5px;color:#e2c6bc;">每次来新包都重新挂载，用户刚按下的选择瞬间穿帮。</p>
</div>
</div>
<div class="snap-card done">
<div class="snap-top"><span class="snap-title">右：OpenAI 做法（按 Key 合并）</span><span class="badge teal">状态保留 · 仅合入新节点</span></div>
<div style="font-size:11px;color:#cbd5e1;margin-bottom:8px;">① 稳定组件/Hook ID → ② 合并旧状态槽 → ③ 只初始化新长出的节点</div>
<div class="snap-kpis">
<div class="snap-kpi"><div class="lbl">CHUNK #1 · 用户已操作</div><div class="val" style="color:#5eead4;">°F · 3 天</div></div>
<div class="snap-kpi" style="border-color:#2f8b92;"><div class="lbl">CHUNK #2 · 合入 Day 4–5</div><div class="val" style="color:#5eead4;">°F · 3 天</div></div>
</div>
<div class="skel-box" style="border-color:#2f8b92;background:#1a272a;min-height:80px;">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-size:11px;color:#99f6e4;">旧状态槽位纹丝不动</span><span class="seg"><span>°C</span><span class="active">°F</span></span></div>
<p style="font-size:11.5px;color:#cfe6e8;">Keyed Reconciliation 认得同一个组件实例，新数据顺顺当当接在后面。</p>
</div>
</div>
</div>

<div class="grid-3" style="margin-top:12px;">
<div class="card compact accent"><h3>1. 稳定身份键</h3><p style="font-size:12.5px;">组件和 Hook 的 ID 不随流式补丁乱变，才能对上号。</p></div>
<div class="card compact teal"><h3>2. 只添新的不动旧的</h3><p style="font-size:12.5px;">保留已修改的 State Slot，新到达节点才走默认初始化。</p></div>
<div class="card compact"><h3>3. 边拼积木边能玩</h3><p style="font-size:12.5px;">用户不用等吐完 100% 就能放心点按钮、拖滑块。</p></div>
</div>

<!-- 前几页讲完大家都觉得原理挺清晰，但真自己写一遍，第一个被用户骂惨的 Bug 通常就是这个。流式回答不是拍完照才给你看，而是边拼积木边让你玩；想要不冲掉用户刚按下的选择，核心就是身份标识不能乱变，合并时只添新的、不动旧的状态槽。 -->

---

<div class="kicker">S12 · Streaming Gotcha ②</div>

# 流式难题 ②：标签还没吐完，界面怎么不白屏不乱跳？

<p class="lead">半截 <code>&lt;Checklist</code> 强行渲染会白屏或高度乱跳（CLS）——四步节奏让页面稳如磐石。</p>

<div class="grid-4" style="margin-top:6px;">
<div class="stage-card"><span class="badge neutral">STEP 01 · 25% 文本先到</span><h3>标题与结论先落位</h3><div class="stage-box"><div style="color:#f5c2ab;font-family:'JetBrains Mono',monospace;font-size:9.5px;margin-bottom:6px;">STREAMING JSX...</div><div style="color:#f4efe8;font-size:11.5px;font-weight:700;margin-bottom:6px;">东京比旧金山暖 3.4°C</div><div style="color:#94a3b8;font-family:'JetBrains Mono',monospace;font-size:9.5px;">&lt;Checklist items=&#123;[...<br/><span style="color:#fbbf24;">(标签尚未闭合)</span></div></div><p style="font-size:11.5px;color:#52483e;">立刻给用户反馈，知道回答已经在生成。</p></div>
<div class="stage-card active-skel"><span class="badge">STEP 02 · 55% 骨架锁高</span><h3>132px 占位 · CLS 0</h3><div class="stage-box" style="border-style:dashed;border-color:#c26a4a;"><div style="color:#f5c2ab;font-family:'JetBrains Mono',monospace;font-size:9px;margin-bottom:9px;">LOCKED HEIGHT: 132PX</div><div class="skel-bar" style="width:90%;"></div><div class="skel-bar" style="width:70%;"></div><div class="skel-bar" style="width:80%;"></div><div class="skel-bar" style="width:58%;"></div></div><p style="font-size:11.5px;color:#52483e;">先占住真实高度，下方消息绝不被顶得乱跳。</p></div>
<div class="stage-card active-done"><span class="badge teal">STEP 03 · 100% 闭合替换</span><h3>原地平滑挂上清单</h3><div class="stage-box" style="border-color:#2f8b92;"><div style="color:#5eead4;font-family:'JetBrains Mono',monospace;font-size:9px;margin-bottom:7px;">HEIGHT STILL 132PX</div><div class="check-item" style="margin-bottom:5px;"><svg width="11" height="11" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#1f5a60"/><path d="M3 6 l2 2 l4 -4" fill="none" stroke="#fff" stroke-width="1.5"/></svg><span>5 × 轻薄上衣</span></div><div class="check-item" style="margin-bottom:5px;"><svg width="11" height="11" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#1f5a60"/><path d="M3 6 l2 2 l4 -4" fill="none" stroke="#fff" stroke-width="1.5"/></svg><span>折叠雨伞（周三雨）</span></div><div class="check-item"><svg width="11" height="11" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="none" stroke="#64748b" stroke-width="1.2"/></svg><span>防风薄外套</span></div></div><p style="font-size:11.5px;color:#52483e;">闭合到达后直接换掉骨架，布局零位移。</p></div>
<div class="stage-card" style="border-color:#b84a27;"><span class="badge">STEP 04 · 异常兜底</span><h3>坏节点退回纯文本</h3><div class="stage-box err"><div style="color:#f5c2ab;font-family:'JetBrains Mono',monospace;font-size:9px;margin-bottom:6px;">ERROR BOUNDARY</div><div style="color:#fee2e2;font-size:11px;font-weight:600;margin-bottom:5px;">&lt;RawScript&gt; 被拦截</div><div style="color:#d6c6c1;font-size:10.5px;">已安全降级为普通文字提示，前面表格与对话正常可用。</div></div><p style="font-size:11.5px;color:#52483e;">局部报错绝不拖崩整条聊天回答。</p></div>
</div>

<!-- 如果说上一页解决的是“别丢用户的操作”，这一页解决的就是“别让画面发疯”。锁住骨架高度听起来是个小细节，但对聊天界面的阅读体感影响巨大；再加上坏节点只退回自己那一块的纯文本，系统就有了真正的容错底气。 -->

---

<div class="kicker">S13 · Live Playground (Static Dual Snapshot)</div>

# 现场试玩：流式生成 + 边流边点

<div class="grid-2" style="margin-top:6px;">
<div class="snap-card streaming">
<div class="snap-top"><span class="snap-title">Streaming 中 · Stage 2 / 3</span><span class="badge">已切 °F 状态保持</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-size:11px;color:#cbd5e1;">Tokyo vs. SF · 5 days</span><span class="seg"><span>°C</span><span class="active">°F</span></span></div>
<div class="snap-kpis">
<div class="snap-kpi"><div class="lbl">AVG HIGH Δ (已保持)</div><div class="val" style="color:#5eead4;">+6.1°F</div></div>
<div class="snap-kpi"><div class="lbl">AVG LOW Δ</div><div class="val">+3.2°F</div></div>
</div>
<table class="snap-tbl">
<thead><tr><th>Day</th><th>Tokyo</th><th>SF</th><th style="text-align:right;">Hi Δ</th></tr></thead>
<tbody>
<tr><td>Mon</td><td>64° / 52°F</td><td>59° / 48°F</td><td style="text-align:right;">+5.4°F</td></tr>
<tr><td>Tue</td><td>68° / 54°F</td><td>57° / 48°F</td><td style="text-align:right;">+10.8°F</td></tr>
<tr><td>Wed</td><td>63° / 50°F (Rain)</td><td>61° / 50°F</td><td style="text-align:right;">+1.8°F</td></tr>
</tbody>
</table>
<div class="skel-box">
<div style="font-family:'JetBrains Mono',monospace;font-size:9.5px;color:#f5c2ab;margin-bottom:6px;">行李清单 · 骨架锁高占位（CLS 0）</div>
<div class="skel-bar" style="width:88%;"></div><div class="skel-bar" style="width:66%;"></div><div class="skel-bar" style="width:74%;"></div>
</div>
</div>
<div class="snap-card done">
<div class="snap-top"><span class="snap-title">Stream 完成 · Stage 3 / 3</span><span class="badge teal">°F 状态延续</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-size:11px;color:#cbd5e1;">Tokyo vs. SF · 5 days</span><span class="seg"><span>°C</span><span class="active">°F</span></span></div>
<div class="snap-kpis">
<div class="snap-kpi"><div class="lbl">AVG HIGH Δ (已延续)</div><div class="val" style="color:#5eead4;">+6.1°F</div></div>
<div class="snap-kpi"><div class="lbl">AVG LOW Δ</div><div class="val">+3.2°F</div></div>
</div>
<table class="snap-tbl">
<thead><tr><th>Day</th><th>Tokyo</th><th>SF</th><th style="text-align:right;">Hi Δ</th></tr></thead>
<tbody>
<tr><td>Mon–Wed</td><td>63–68°F</td><td>57–61°F</td><td style="text-align:right;">+1.8–10.8°F</td></tr>
<tr><td>Thu</td><td>66° / 54°F</td><td>63° / 52°F</td><td style="text-align:right;">+3.6°F</td></tr>
<tr><td>Fri</td><td>70° / 55°F</td><td>61° / 50°F</td><td style="text-align:right;">+9.0°F</td></tr>
</tbody>
</table>
<div class="check-list">
<div class="check-item"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#1f5a60"/><path d="M3 6 l2 2 l4 -4" fill="none" stroke="#fff" stroke-width="1.5"/></svg><span>5 × Tops</span></div>
<div class="check-item"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#1f5a60"/><path d="M3 6 l2 2 l4 -4" fill="none" stroke="#fff" stroke-width="1.5"/></svg><span>2 × Trousers</span></div>
<div class="check-item"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#1f5a60"/><path d="M3 6 l2 2 l4 -4" fill="none" stroke="#fff" stroke-width="1.5"/></svg><span>Compact umbrella</span></div>
<div class="check-item"><svg width="12" height="12" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="none" stroke="#64748b" stroke-width="1.2"/></svg><span>Windproof jacket</span></div>
</div>
</div>
</div>

<p style="font-size:11.5px;color:#655b50;margin-top:9px;">Marp 专注静态排版与可编辑 PPTX；互动版 Replay Streaming 与 Cookie Stand 请体验：<a class="portal-link" href="/slidev/">/slidev/</a> · <a class="portal-link" href="/animotion/">/animotion/</a> · <a class="portal-link" href="/react-mdx/">/react-mdx/</a></p>

<!-- 光讲原理不如亲手点两下。左边是 Streaming 走到一半的快照，用户已经把 °C 切成 °F 并保持住状态，下方行李清单还是灰色的锁高骨架；右边是流式完成态，清单原地冒出来，°F 选择稳稳延续。注：真实数据里周三有小雨，所以 1–2 天行程不加雨伞，3–5 天自动加上雨伞。 -->

---

<div class="kicker">S14 · Practical Takeaways &amp; Q&amp;A</div>

# 如果是自己做 AI 产品，能带走的三条经验

<div class="split-5-7" style="margin-top:10px;">
<div class="card accent" style="display:flex;flex-direction:column;justify-content:space-between;"><div class="num" style="font-size:40px;">01</div><div><h3 style="font-size:17px;">别上来就造大轮子，一步步来</h3><p style="font-size:14px;">先用 Markdown 和几张高频预置卡片跑起来；真等到大家天天问定制对比、算账、筛选，再上受限组件和流式编译栈。</p></div></div>
<div class="stack-sm">
<div class="card teal" style="display:flex;gap:14px;align-items:flex-start;"><div class="num" style="color:#1f5a60;font-size:28px;">02</div><div><h3>先立规矩，再给能力</h3><p style="font-size:13.5px;">把组件白名单、设计系统默认值和沙箱权限边界先画清楚，配合自动红队检查。规矩越明白，输出越稳、Token 越省（实测 -30.2%）。</p></div></div>
<div class="card" style="display:flex;gap:14px;align-items:flex-start;"><div class="num" style="font-size:28px;">03</div><div><h3>流式细节决定像不像好产品</h3><p style="font-size:13.5px;">别偷懒“等吐完再一把画出来”。保住用户边看边点的状态、用锁高骨架稳住页面别乱跳、坏节点退回纯文本，最拉口碑。</p></div></div>
</div>
</div>

<div style="margin-top:20px;border-top:1px solid #ddd3c4;padding-top:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
<strong style="font-family:'Fraunces','Newsreader',Georgia,serif;font-size:25px;">Q &amp; A · <em style="color:#b84a27;font-weight:500;">欢迎交流</em></strong>
<div style="display:flex;gap:10px;align-items:center;"><a class="portal-link" href="/slidev/">/slidev/</a><a class="portal-link" href="/animotion/">/animotion/</a><a class="portal-link" href="/react-mdx/">/react-mdx/</a><a class="portal-link" href="/marp/">/marp/</a><a class="portal-link" href="/" style="font-weight:600;">← 对比门户</a></div>
</div>

<!-- 收尾时就留给大家这三条我自己也用得上的经验：选型一步步来，规矩先立好，流式细节别将就。Intelligent UI 最打动人的地方，不是让模型学会了写花里胡哨的网页，而是用一套克制又扎实的工程手段，把一次次对话真正做成了顺手的工具。谢谢大家，欢迎随便提问！ -->
