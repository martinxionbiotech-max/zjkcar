# zjkcar 英文站写作与内容深度审计

Date: 2026-12-06  
Scope: `src/content/articles-en` / 71 English articles  
Build: `npm run build` — PASS  
Render: 157 HTML files / 156 sitemap pages

## 1. 总体结论

```text
英文站已经“完整”，但还不是“native-ready”。
```

两轴评分：

```text
单页写作质量：3.4 / 5
全站英文一致性：2.8 / 5
内容深度：7.6 / 10
技术覆盖：9.0 / 10
```

判断：

```text
信息量足够，结构完整，
但机器翻译痕迹、标题截断、句长和文体不统一明显。
```

适合作为英文 beta / 内部预览，不适合直接当作英文母语内容发布。

## 2. 语料规模

```text
英文文章：71
正文词数：185,457
平均：2,612 words / article
中位数：3,394 words
最短：597 words
最长：5,604 words
```

分布：

```text
1,500+ words：51 篇
800–1,500 words：19 篇
300–800 words：8 篇
under 300：0
```

结论：

```text
多数文章有足够深度；
约 12 篇低于 1,000 words，需要补内容或合并。
```

最短的页面集中在：

```text
winter hiking
family outdoor transport
outdoor safety
team building
sunrise photography
Haidian hiking
Datong two-day
ski gear rental
```

## 3. 写作量化指标

```text
Sentences：10,704
Sentence length mean：17.3
Median：15.0
>40 words：3.37%
>50 words：1.67%
>60 words：0.93%
Em dash / 1k words：0.51
Flesch reading ease：38.3
```

判读：

```text
Flesch 38.3 偏难。
旅行消费站更适合 50–60；
当前文本有大量长解释句和从句。
```

最长句达到：

```text
192 words — guides-beijing-charter-vs-car-rental.md
167 words — routes-datong-to-mount-hengshan.md
157 words — guides-chongli-ski-resorts-comparison.md
153 words — services-datong-charter.md
```

其中前两条实际是表格被抽取器合并，不应按“散文长句”处理；但其余 100+ 词句子仍需拆分。

## 4. 明显优点

```text
71 篇都有 The Author's Take
71 篇都有 Simulation / 例子推演
71 篇都有外部来源区块
274 个外部链接
588 个英文内链
62 / 71 篇自动识别到 FAQ 区块
```

内容深度并不薄：

```text
51 篇 > 1,500 words
```

英文站不是“把中文标题翻译一下”的空壳，正文、FAQ、来源和判断块都在。

## 5. 主要写作问题

### 5.1 模板化表达密度过高

实测高频 4-gram：

```text
it is recommended to：209
be confirmed based on：146
based on the actual：133
need to be confirmed：123
start and end points：112
be confirmed in advance：110
```

常见句首：

```text
if the…：439
if you…：287
do not…：221
it is…：188
for example…：181
suitable for…：151
```

这会让连续阅读时明显感觉“同一套翻译模板”。

### 5.2 标题被截断

英文标题被压到 60 字符后，出现不自然结尾：

```text
Family Charter Travel Services Around Beijing | |
Multi-Day Outdoor Travel Charter Service Around Beijing | |
Pet-Friendly Chartered Car Service Around Beijing | |
```

这类标题不是英文编辑结果，而是截断后的字符串。

### 5.3 拼写风格不统一

```text
traveling：180
travelling：22

organized：34
organised：2

analyze：2
analyse：1

license：2
licence：0
```

多数派是美国英语，但仍有英式残留。  
建议定一个 house style，并全站统一。

### 5.4 标题大小写不统一

```text
H2/H3：
sentence case：1,771
title case：1,031
```

同一站内两种标题规范混用，连续阅读会露出非母语编辑痕迹。

### 5.5 仍有中文残留

```text
11 个文件
35 个中文字符
```

例子：

```text
actual 停留 time
Beijing family 周边游
planned 停留 time
```

这不是“专有名词保留”，而是翻译漏词。

### 5.6 FAQ 识别不完整

自动识别到 FAQ 的文章：

```text
62 / 71
```

9 篇可能因为标题被翻译成不同形式，或者 FAQ 区块没有完整保留，建议人工核对。

### 5.7 英文地图仍是中文标签

英文页面的正文已经英文，但 `RegionMap` / `RouteMap` 的 SVG 地名和部分 caption 仍是中文。

这会影响英文页面的完整感，但不属于写作层面。

## 6. 内容深度评价

### 好的部分

```text
大部分文章不是摘要，而是完整解释
路线结构、装备、等待、返程都有展开
The Author's Take 有明确立场
例子推演不是单纯结论
```

### 不足

```text
约 12 篇低于 1,000 words
部分核心服务页的英文版本比中文短
短页集中在家庭、安全、冬季、团建等决策型主题
```

内容深度建议：

```text
先把 12 篇短页补到 1,200+ words
再考虑新增英文页面
```

## 7. 行级修改示例

| 原文 | 建议 | 原因 |
|---|---|---|
| `it is recommended to confirm...` | `confirm... before departure` | 去掉模板句 |
| `be confirmed based on the actual itinerary` | `confirm against the itinerary` | 更自然、更短 |
| `actual 停留 time` | `actual time on site` | 中文残留 |
| `Family Charter Travel Services Around Beijing \| \|` | `Family Charter Services Around Beijing` | 标题截断 |
| `The following factors need to be considered` | `Consider these factors` | 减少冗余 |
| `Whether you are...` | 直接写场景 | 避免泛化开头 |

## 8. 评分

```text
语法正确性：3.8 / 5
语义准确度：3.5 / 5
词汇自然度：3.0 / 5
术语一致性：3.0 / 5
可读性：3.0 / 5
全站文体一致性：2.8 / 5
内容深度：7.6 / 10
```

## 9. 结论与下一步

```text
不需要重写整个英文站。
需要一次系统性英文 copyedit。
```

优先级：

```text
P1：标题重写，去掉截断和双竖线
P1：统一美式拼写和标题大小写
P1：清理中文残留
P1：拆分 100+ 词长句
P2：压低模板句密度
P2：补 12 篇短页
P2：把 FAQ 统一成 FAQ / Frequently Asked Questions
P3：英文版地图标签
```

如果目标是英文母语发布，建议先做：

```text
1 轮全站 copyedit
1 轮 10 篇核心页人工重写
1 轮英文标题和 meta 重写
```

当前英文站可以作为 beta，但不建议直接作为最终英文品牌内容上线。
