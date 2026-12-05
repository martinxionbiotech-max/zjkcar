# zjkcar 内容质量审计与 Pillar / Cluster 扩建建议

Date: 2026-12-05  
Repo: `/root/.openclaw/workspace/repos/zjkcar`  
Scope: 49 篇已导入中文文章 + 7 个站级页面。

## 1. 总体判断

内容基础比预期好：

```text
文章数：49
CJK 字符：3,209–7,843
中位数：5,388
平均：5,347
```

```text
H2 平均：12.2
所有文章 H2 ≥ 9
内链平均：9.4
所有文章内链 ≥ 5
5-gram 最高相似度：0.177
相似度 ≥ 0.35 的页面对：0
```

也就是说，这批内容不是薄文，也不是明显互相抄袭的批量页面。真正的问题不在“字不够”，而在三处：

1. **权威证据为零**：49 篇文章的外部链接总数为 0。
2. **Pillar 结构不完整**：只有两篇事实上的 pillar，且都缺 FAQ。
3. **部分区域和活动没有形成闭环**：Pinggu、Shunyi/Tongzhou、崇礼雪场之间、坝上多日、云冈石窟等仍缺页。

## 2. 类型结构

```text
service：13
guide：9
destination-guide：8
route：6
informational：6
commercial：5
scenario：1
destination：1
```

这是一个“服务页 + 路线页 + 地区 guide”混合结构，缺少清晰的 **主题 pillar → 区域 cluster → 服务转化页** 路径。

## 3. 单篇质量

### 优点

- 全部超过 3,200 个 CJK 字符。
- 全部至少 9 个 H2，结构完整。
- 全部有 5 个以上内链。
- 43/49 有可见 FAQ。
- 重复度低，不存在明显关键词自我竞争。
- 服务页与 guide 的分工基本清楚。

### 主要缺陷

#### 外部来源为 0

49 篇文章没有任何 `http://` / `https://` 外部来源。  
对于道路开放、景区交通、车站接驳、滑雪场运营等高时效内容，这是最大的 E-E-A-T 缺口。

建议每篇至少补 2–4 个真实来源：

```text
当地交通/文旅官方公告
景区官方交通页
铁路/机场官方信息
天气与道路管理部门
```

#### 6 篇文章缺 FAQ

```text
/guides/beijing-outdoor-transportation/
/routes/beijing-to-chongli-skiing/
/services/hiking-trailhead-pickup/
/destinations/grassland-sky-road/
/guides/beijing-hiking-routes-transportation/
/routes/beijing-to-datong/
```

这 6 篇中有 2 篇是候选 pillar，优先补。

## 4. 现有 Pillar 评估

### 已有候选 Pillar A

```text
/guides/beijing-outdoor-transportation/
```

```text
CJK：3,724
H2：10
内链：6
FAQ：无
外部来源：0
```

判断：可升级为 **北京户外交通总 pillar**。  
需要补：

```text
FAQ 5–7 条
区域选择表
活动 × 交通结构矩阵
8–12 个 cluster 链接
4–6 个官方来源
```

### 已有候选 Pillar B

```text
/guides/beijing-hiking-routes-transportation/
```

```text
CJK：3,212
H2：11
内链：5
FAQ：无
外部来源：0
```

判断：可升级为 **北京徒步路线与接驳 pillar**。  
需要补：

```text
环线 / 穿越 / 多点接应决策表
按区域分组的 cluster 链接
FAQ 5 条
3–5 个官方或可信来源
```

## 5. 建议新增的 Pillar

| 优先级 | Pillar | URL | 目标字数 | 说明 |
|---|---|---|---:|---|
| P0 | 北京滑雪与崇礼交通 | `/guides/beijing-ski-transportation/` | 2,800–3,500 | 连接滑雪服务、崇礼路线、装备运输、酒店接驳 |
| P0 | 坝上草原交通 | `/guides/bashang-grassland-transportation/` | 2,500–3,200 | 张北、沽源、丰宁、草原天路统一入口 |
| P1 | 大同周边交通 | `/guides/datong-transportation/` | 2,500–3,200 | 古城、云冈、悬空寺、恒山 |
| P1 | 户外装备运输 | `/guides/outdoor-gear-transportation/` | 2,000–2,800 | 雪具、露营、自行车、摄影器材 |
| P2 | 北京周边活动交通 | `/guides/beijing-outdoor-activity-transportation/` | 2,500–3,000 | 徒步、骑行、越野跑、攀岩、摄影统一入口 |

## 6. 需要增加的 Cluster

### A. 北京徒步区域

现有：

```text
门头沟、房山、怀柔、密云、延庆、昌平
```

缺口：

```text
/guides/beijing-pinggu-hiking-transportation/
/guides/beijing-shunyi-tongzhou-outdoor-transportation/
```

推荐优先级：P0 / P1。  
这两页补完后，北京主要方向基本闭环。

### B. 滑雪与崇礼

现有：

```text
北京到崇礼滑雪
张家口站到崇礼
崇礼酒店到雪场
滑雪装备运输
崇礼包车
```

缺口：

```text
/guides/chongli-ski-resort-transfer/
/guides/beijing-to-chongli-train-vs-charter/
/guides/chongli-ski-gear-rental-and-transport/
```

推荐优先级：P0 / P1。  
`chongli-ski-resort-transfer` 是最直接的服务转化页。

### C. 坝上草原

现有：

```text
草原天路目的地
张北草原徒步
沽源坝上
丰宁坝上
草原天路包车
坝上包车
```

缺口：

```text
/guides/bashang-grassland-multi-day-transportation/
/guides/bashang-photography-transportation/
/guides/bashang-road-and-season-guide/
```

推荐优先级：P0 / P1。  
坝上内容长，但“多日怎么安排”和“摄影日出/日落”是明显搜索意图。

### D. 大同

现有：

```text
大同包车
北京到大同
大同一日游
大同到悬空寺
大同到恒山
```

缺口：

```text
/guides/datong-yungang-grottoes-transportation/
/guides/datong-ancient-city-transportation/
/guides/datong-two-day-transportation/
```

推荐优先级：P0 / P1。  
云冈石窟和古城是独立搜索需求，不应只在大同一日游里出现。

### E. 户外活动交通

现有：

```text
露营、骑行、越野跑、攀岩、摄影
```

缺口：

```text
/guides/outdoor-gear-transport-checklist/
/guides/beijing-family-outdoor-transportation/
/guides/beijing-team-building-transportation/
```

推荐优先级：P1 / P2。  
这三篇更偏“决策 + 车型/装备”，可与服务页形成双向链接。

## 7. 建议新增内容批次

### 批次 1：P0 Pillar + 4 Cluster

```text
1. /guides/beijing-ski-transportation/        新建 pillar
2. /guides/bashang-grassland-transportation/   新建 pillar
3. /guides/beijing-pinggu-hiking-transportation/
4. /guides/chongli-ski-resort-transfer/
5. /guides/bashang-grassland-multi-day-transportation/
6. /guides/datong-yungang-grottoes-transportation/
```

### 批次 2：P1 Cluster

```text
7. /guides/beijing-shunyi-tongzhou-outdoor-transportation/
8. /guides/beijing-to-chongli-train-vs-charter/
9. /guides/chongli-ski-gear-rental-and-transport/
10. /guides/bashang-photography-transportation/
11. /guides/datong-ancient-city-transportation/
12. /guides/outdoor-gear-transport-checklist/
```

### 批次 3：权威与结构修复

```text
13. 为 6 篇缺 FAQ 的文章补 FAQ
14. 为 13 篇 service / commercial 页补 2–4 个官方来源
15. 把 2 个候选 pillar 升级到 2,800–3,500 字
16. 从每个 cluster 回链到对应 pillar 与服务页
```

## 8. 每篇内容的验收规格

### 新 Pillar

```text
CJK：2,500–3,500
H2：10–12
FAQ：5–7
外部来源：4–6
内链：10–18
表格：1–2
```

### 新 Cluster

```text
CJK：1,200–2,000
H2：6–8
FAQ：3–5
外部来源：2–4
内链：6–10
表格：1
```

### 所有页面

```text
Title ≤60
Description ≤160
H1 = 1
无断链
无 orphan
schema：Article + BreadcrumbList
```

## 9. 最终建议

```text
不要继续增加更多“北京周边包车服务”泛页。
现有 service 页已经足够覆盖商业意图。

下一阶段应做：
1 个滑雪 pillar
1 个坝上 pillar
2 个区域徒步 cluster
1 个崇礼雪场接驳 cluster
1 个坝上多日 cluster
1 个云冈石窟 cluster
```

当前内容质量评分：

```text
深度：8.5 / 10
结构：8.8 / 10
内链：8.7 / 10
去重：9.4 / 10
权威来源：2.0 / 10
Pillar/Cluster 架构：6.0 / 10
```

结论：**文章本身不差，缺的是权威证据与一套可导航的主题架构。**
