# zjkcar 深度内容审计 — 2027-01-02

> 修复进度见 `docs/content-audit-2027-01-round1.md`（2027-01-02 Round 1）。

Scope: `zjkcar.com` 全站 210 个 sitemap 页面 / 210 个 HTML（另 1 个 404）；
源码提交 `fd10291`；`npm run build` 通过（211 HTML），线上 CSS hash
`/_astro/_slug_.yZFc7CUX.css` 与本地一致，sitemap 210 条与本地一致。

审计口径：内容镜头 7 维（准确性 25% / 内容深度 20% / 原创性 15% / 读者价值 15% /
结构与内链 10% / 证据 10% / 覆盖面 5%）。这是内容分，不是站点技术 SEO 分。

## 1. 结论

```text
综合内容分：6.4 / 10
```

| 维度 | 权重 | 得分 | 加权 |
|---|---:|---:|---:|
| 准确性 | 25% | 6.5 | 1.63 |
| 内容深度 | 20% | 7.5 | 1.50 |
| 原创性 | 15% | 7.0 | 1.05 |
| 读者价值 | 15% | 6.0 | 0.90 |
| 结构与内链 | 10% | 4.5 | 0.45 |
| 证据 | 10% | 4.5 | 0.45 |
| 覆盖面 | 5% | 8.5 | 0.43 |
| **合计** | **100%** |  | **6.4** |

一句话判断：

```text
体量和题域已经够大，问题不在“没内容”。
问题在内容可信度与发布卫生：内部编辑说明被公开、英文内链指回中文、
证据全部停在 9 个政府门户首页。这三项拉低了读者价值和结构分。
```

## 2. 内容规模

210 个页面 = 中文 105 + 英文 105。两种语言页面族完全对齐：

| 页面族 | 每语言页数 | 中文中位（汉字） | 英文中位（words） |
|---|---:|---:|---:|
| 指南详情 | 59 | 1,714 | 1,366 |
| 服务详情 | 24 | 5,174 | 3,526 |
| 路线详情 | 7 | 5,375 | 3,731 |
| 目的地详情 | 1 | 3,952 | 2,714 |
| 指南索引 | 1 | 4,933 | 1,999 |
| 服务索引 | 1 | 2,335 | 910 |
| 路线索引 | 1 | 1,126 | 418 |
| 目的地索引 | 1 | 642 | 368 |
| 首页 | 1 | 2,512 | 1,046 |
| 信任页（about / contact / privacy / terms / cookies / disclaimer / insurance / refund / legal） | 9 | 726 | 367 |
| **内容页 91** | **91** | **4,579** | **3,135** |

深度分档（内容页 91 篇 / 语言）：

```text
英文 >=1,800 words: 49 / 91
中文 >=1,800 汉字: 53 / 91
英文 <1,000 words: 21 / 91
英文 <1,500 words: 38 / 91（指南详情 31 / 59）
中文指南详情 <1,500 汉字: 24 / 59
最短：/en/services/beijing-airport-business-transfer/ 664 words
      /guides/beijing-zhangjiakou-datong-road-trip/ 937 汉字
```

正面的基础：

```text
全部 210 页：H1 = 1、canonical 自指、title 唯一且 <=60、description 唯一
broken internal links: 0
llms.txt 覆盖 210 / 210；markdown sidecar 210 / 210
FAQPage 182 页 / 994 问 / 答；Article 182、BreadcrumbList 182
JSON-LD 解析错误：0 / 1,020 blocks
```

## 3. 必须先处理的三项

### P0-1 内部编辑说明被公开 — 72 页（中文 40 / 英文 32）

公开 HTML 里出现：

```text
Extra entry points:
  Editorial and Publishing Notes  26 页
  Editorial and Publishing Notes 相关内容: Page Positioning 16 页
  SEO Recommendations 5 页
  Fact Verification Before Publishing 3 页
中文:
  编辑与发布说明 36 页
  发布前核实 23 页
  页面定位 18 页
  图片建议 33 页
```

合并后 **72 / 182 个内容页**（39.6%）带编辑内部说明，占 210 页的 34%。
例子 `/guides/beijing-camping-transportation/` 的公开正文有：

```text
Fact Verification Before Publishing
Needs verification:
1. Whether camping activities are permitted in the camping areas covered on the page.
2. Whether the relevant campsites are operating normally.
...
Do not claim, without verification, that a natural area allows free camping...
```

这些不是读者内容：`Page Positioning`、`SEO Recommendations`、`图片建议`、
`发布前核实` 都是给编辑看的指令。它们直接影响准确性观感与读者价值；
读者看到一个页面自己写「需要核实」，不会把它当作可信指南。

### P0-2 英文站内链指向中文页 — 186 条 / 16 页

16 个英文页面有 **186** 条正文内链指向中文版本，而对应 URL 的英文版真实存在：

```text
/en/guides/index.html    59
/en/index.html           40
/en/services/index.html  24
/en/routes/index.html     7
其余 11 个详情页        55（每页 5 条）
/en/destinations/         1
```

结果：

```text
英文 105 页中有 34 页从 /en/ 首页不可达（unreachable）
其中 11 页零入链（orphan）：
  /en/guides/bashang-road-and-season-guide/
  /en/guides/beijing-family-outdoor-transportation/
  /en/guides/beijing-haidian-hiking-transportation/
  /en/guides/beijing-photography-sunrise-transportation/
  /en/guides/beijing-pinggu-hiking-transportation/
  /en/guides/beijing-shunyi-tongzhou-outdoor-transportation/
  /en/guides/beijing-team-building-outdoor-transportation/
  /en/guides/beijing-zhangjiakou-datong-road-trip/
  /en/services/beijing-cycling-support/
  /en/services/beijing-to-datong-charter/
  /en/services/beijing-trail-running-support/
```

原因在模板层：英文索引与首页把 `entry.data.slug` 直接当 href
（`src/pages/en/guides/index.astro:92`、`src/pages/en/services/index.astro:95`、
`src/pages/en/index.astro:130/144/152/159`、`src/pages/en/routes/index.astro:17`、
`src/pages/en/destinations/index.astro:16`）。slug 本身是中文 URL 的 slug，
英文页少拼了 `/en` 前缀。另有 106/106 英文页的 brand logo（header + footer）
`href="/"`，也落到中文首页。中文站没有这个问题（105/105 从首页可达）。

### P0-3 证据停在 9 个门户首页 — 0 条行内引用

```text
182 / 182 内容页有「外部来源与核对口径」块
全站 external link 集合只有 9 个 URL / 9 个域名：
  www.12306.cn        （都是 /index/ 首页）
  www.beijing.gov.cn
  jtw.beijing.gov.cn
  whlyj.beijing.gov.cn
  www.mct.gov.cn
  www.gov.cn
  www.mot.gov.cn
  www.dt.gov.cn
  yllhj.beijing.gov.cn
```

每个页面挂 3–5 条，固定来自 9 组 set 之一；**0 / 179 页在来源块之前有站外链接**
（即没有一条行内引用）。前 3 个最常见的 set 就覆盖了 78 + 54 + 20 页。
这只能算「提醒读者去政府网站核对」，不能算对页面具体断言的证据：
没有具体公告、景区预约页、列车时刻表、道路通告页、开放时间页的链接。

## 4. 其他高优先级发现

### 4.1 立场块存在，但模板化 — 中文 61 页成组重复

`The Author's Take` 覆盖实际是 **182 / 182** 内容页
（`site-audit.py` 报 84/210 是正则只认 `In our view` 等、不认
`The Author's Take`，也不能识别中文页面；本轮更正这个低估）。

问题是：

```text
91 / 91 中文文章使用英文 H2 "The Author's Take"
91 / 91 中文文章使用英文小标签 Position / Reasoning / Simulation / Disclosure
91 / 91 英文文章同样有四个小标签

中文立场块两两 6-gram Jaccard > 0.5 的有 263 对、8 组：
  14 页、12 页、9 页、9 页、7 页、4 页、4 页、2 页（合计 61 页）
最大相似 0.94（beijing-huairou ↔ guides-beijing-fangshan）
英文 13 对 / 2 组（最大 0.75）
```

重复的是 `理由 / 模拟案例 / 说明` 的整段，只有第一句 `Position` 逐页不同。
按审计口径，同一组三段出现在 >=10 页按模板立场计 0：中文最大两组
（14 页 + 12 页）至少 26 页不应计为「独立立场」。
此外指南详情页高度模板化：中文 59 / 59 都有
`情景`、`The Author's Take`、`外部来源与核对口径`、
`把路线交给熟悉地形的人` 四个收尾 H2；英文 59 / 59 都有
`The Author's Take` 与 `Plan the route with local transport knowledge`
（`Scenario` 51 / 59、`External sources…` 相关变体合计 55 / 59）。

### 4.2 正文模板与重复字句

```text
中文最高 5-gram（<main>）：0.228
  /guides/chongli-ski-gear-rental-and-transport/ ↔ /guides/beijing-to-chongli-train-vs-charter/
英文最高：0.175
  /en/services/beijing-business-charter/ ↔ /en/guides/business-charter-transportation/
5-gram >0.12 的对数：中文 17 / 英文 8
```

没有发现抄袭级重复，但常见模板句很多：例如中文「这是编辑判断，不是官方公告」
一类说明句在全站多次出现；英文
`This is an editorial judgment, not an official announcement...` 37 次。
这不是致命问题，但会让「每篇自己的判断」看起来像批量生成。

### 4.3 description 长度越界 116 / 210

按书写系统口径（中文 60–80 字、英文 140–155 字符）：

```text
中文 59 / 105 越界：<60 字 56 页，>80 字 3 页
英文 57 / 105 越界：<140 字符 45 页，>155 字符 12 页
中位数：中文 58 字、英文 142 字符
```

### 4.4 更新时间与署名

```text
文章日期：中文 62 篇为 2026-12-05、29 篇为 2026-12-06；英文 91 篇全为 2026-12-06
可见「最后核对 / Last updated」只出现于 14 个法律/信任页
文章正文没有可见的作者、审稿人或核对日期
```

站点有运营主体、地址、电话、邮箱与法律页（E-E-A-T 基础是好的），但文章级
「谁写的、何时核对过」仍缺。

## 5. 修复清单（按权重 × 可提升分排序）

1. **删除公开页面上的内部编辑说明** — 72 页 / 约 2 小时。
   删掉 `## Editorial and Publishing Notes` / `## 编辑与发布说明` 到下一个 H2，
   包括 `页面定位`、`图片建议`、`SEO 建议`、`发布前核实`。修复后可同时消除
   「页面承认未核实」的信任损伤。预计内容分 +0.3–0.4。
2. **修英文站 locale 链接** — 16 个模板 / 186 条链接 / 约 1 小时。
   给英文卡片 href 加 `/en` 前缀（统一 helper），brand logo 按 locale 指
   `/en/` 或 `/`；验收：`unreachable from home = 0`、`orphan = 0`、
   英文页指向中文版本的正文链接 = 0。预计内容分 +0.3–0.5。
3. **把证据从门户首页升级为具体来源** — 182 页 / 4–8 小时。
   先给每条核心事实（列车站/时长、景区开放、道路管制、预约规则）挂对应
   官方公告或景区页面；至少先覆盖被 `发布前核实` 点名的页面。每页 1–2 条
   行内引用，来源块保留。预计证据维度 +2 分（总分 +0.2）。
4. **去掉模板化立场块与英文标签** — 中文 61 页 / 约 4 小时。
   中文页改中文 H2 与中文标签，或直接改写为自然段；14 页、12 页两组的
   Reasoning / Simulation / Disclosure 必须逐页重写。预计原创性 +0.5–1。
5. **补 description 长度** — 116 页 / 约 2 小时。按页族批量重写；中文 56 页
   补到 60–80 字，英文 45 页补到 140–155 字符，逐条写不要挂同一尾巴。
6. **补文章级核对日期与署名** — 182 页 / 约 1 小时。至少加
   `Editorially reviewed by <team> · Last checked YYYY-MM-DD`（没有真人姓名
   就用团队/机构名，不造 Person）。预计准确性观感 +0.1–0.2。
7. **加厚最薄 21 篇英文页与 24 篇中文指南** — 3–6 小时。优先
   `/en/services/beijing-airport-business-transfer/`、
   `/en/guides/beijing-corporate-event-transportation/`、
   `/en/guides/datong-business-visit-transportation/` 等低于 800 words 的页面；
   用具体数据表（车型装载、时间窗、费用构成）加厚，不写重复介绍。
8. **减少数字稀疏的通用 checklist** — 182 页 / 持续。站内数字 token 密度
   约 6–12 / 1,000 单位，多数页面是「需要确认……」清单；优先把 10 篇核心
   指南改写成可复算的算例（人数 × 车型 × 行李 × 等待时间）。

## 6. 与上一轮的关系

上一轮 `deep-content-audit-2026-12-06.md` 给 8.4 / 10，基于 62 篇内容文章；
本轮是 91 篇 / 语言 + 210 页。不能直接算分数升降。本轮首次量化了上轮未测的
三项：内部编辑说明泄漏（72 页）、英文 locale 内链错误（186 条 / 34 页不可达）、
来源只有 9 个门户首页（0 行内引用）。因此本轮综合分低于上轮，不是内容变差，
而是审计口径变得更严格，发现了发布层与模板层的真实缺陷。
