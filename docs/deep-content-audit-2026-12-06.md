# zjkcar 深度内容审计 — 2026-12-06

Scope: 62 篇内容文章 + 8 个站级页面，基于当前 `adc9082` / 内容提交 `22ab881`。

## 1. 总体评价

```text
内容深度：9.3 / 10
结构完整度：9.2 / 10
选题差异化：9.0 / 10
内链：8.8 / 10
去重：9.3 / 10
权威来源：6.5 / 10
EEAT：8.0 / 10
AIO：9.5 / 10
综合：8.4 / 10
```

判断：

```text
这是一个可上线的内容型商业站基础，
不是薄文站，也不是关键词堆砌站。
```

但仍然不是“内容完成品”。当前主要问题从“没有内容”变成了：

```text
1. 来源是页尾统一入口，不是行内事实引用
2. 例子是类型模板，不够页面特有
3. 部分区域和活动还缺 Pillar / Cluster
4. 路线数据仍偏“决策框架”，缺真实点位级细节
```

## 2. 当前内容规模

```text
文章：62
CJK：955–7,999
中位数：5,067
平均：4,616
H2：最少 8，平均 13.2
内链：最少 5，平均 8.8
外部来源：239 个链接，3–4 / 篇
FAQ：55 / 62
例子推演：62 / 62
```

类型结构：

```text
guide：21
service：13
destination-guide：9
route：6
informational：6
commercial：5
scenario：1
destination：1
```

## 3. 内容质量

### 强项

- 所有文章都有实际正文，没有 300 字薄页。
- H2 结构充足，平均 13.2 个 H2。
- 内链平均 8.8 条，文章之间有真实主题关系。
- 5-gram 最高相似度 0.189，没有 ≥0.30 / 0.35 的重复页对。
- 62 篇都有“例子推演”。
- 62 篇都有页尾外部来源。
- 55 篇有 FAQ。
- FAQPage、Service、TravelAgency 结构化数据已接。

### 弱项

#### 1. 例子是类型模板

当前 62 篇的“例子推演”按类型复用：

```text
service、commercial、route、guide、destination-guide、informational、scenario、destination
```

问题：

- 读起来像统一的编辑模板。
- 不是每篇自己的真实场景。
- 对具体路线、具体入口、具体装备量的解释不够。

应该优先把 15 篇核心页改成页面特有例子：

```text
/guides/beijing-ski-transportation/
/guides/chongli-ski-resort-transfer/
/guides/beijing-hiking-routes-transportation/
/guides/beijing-pinggu-hiking-transportation/
/guides/beijing-huairou-hiking-transportation/
/guides/beijing-miyun-hiking-transportation/
/guides/beijing-yanqing-hiking-transportation/
/guides/beijing-changping-hiking-transportation/
/guides/beijing-fangshan-hiking-transportation/
/guides/beijing-mentougou-hiking-transportation/
/guides/bashang-grassland-transportation/
/guides/bashang-grassland-multi-day-transportation/
/guides/datong-transportation/
/guides/datong-yungang-grottoes-transportation/
/guides/beijing-to-chongli-train-vs-charter/
```

#### 2. 外部来源不是行内引用

现在每篇末尾有 3–4 个官方入口，但正文中的关键事实没有 `[1]` / `[2]` 对应关系。

高风险事实：

```text
高铁站到雪场的时间
景区开放/关闭季节
草原天路通行状态
停车和入口位置
雪场之间距离
```

建议：

```text
正文关键事实 → 行内编号
文末来源 → 编号列表
每篇 2–4 个行内引用
```

#### 3. 7 篇缺 FAQ

```text
/guides/beijing-outdoor-transportation/
/routes/beijing-to-chongli-skiing/
/services/hiking-trailhead-pickup/
/guides/hiking-trip-return-transportation/
/destinations/grassland-sky-road/
/guides/beijing-hiking-routes-transportation/
/routes/beijing-to-datong/
```

其中两篇是核心 Pillar，应优先。

#### 4. 真实路线细节不足

当前文章讲“起终点、装备、等待、返程”，但部分页面缺少：

```text
具体山口/入口名称
停车位置与容量
最后一段道路类型
徒步终点接应点
海拔/爬升/距离区间
淡旺季通行限制
```

不是每篇都要写成轨迹攻略，但至少应把“交通节点”写实。

## 4. 现有 Pillar / Cluster 结构

### 北京户外交通

已有：

```text
/guides/beijing-outdoor-transportation/
/guides/beijing-hiking-routes-transportation/
/guides/beijing-mountain-hiking-transportation/
```

区域 Cluster：

```text
门头沟
房山
怀柔
密云
延庆
昌平
平谷
顺义 / 通州
```

### 滑雪 / 崇礼

已有：

```text
/guides/beijing-ski-transportation/
/guides/chongli-ski-resort-transfer/
/guides/beijing-to-chongli-train-vs-charter/
/guides/chongli-ski-gear-rental-and-transport/
/guides/beijing-ski-equipment-transportation/
/guides/chongli-hotel-to-ski-resorts/
/routes/beijing-to-chongli-skiing/
/routes/zhangjiakou-station-to-chongli/
/services/beijing-ski-charter/
/services/chongli-charter/
```

### 坝上 / 草原天路

已有：

```text
/guides/bashang-grassland-transportation/
/guides/bashang-grassland-multi-day-transportation/
/guides/bashang-photography-transportation/
/guides/zhangbei-grassland-hiking/
/guides/guyuan-bashang-grassland-travel/
/guides/fengning-bashang-grassland-travel/
/destinations/grassland-sky-road/
/services/bashang-grassland-charter/
/services/grassland-sky-road-charter/
```

### 大同

已有：

```text
/guides/datong-transportation/
/guides/datong-yungang-grottoes-transportation/
/guides/datong-ancient-city-transportation/
/guides/datong-one-day-trip-transportation/
/routes/datong-to-xuankong-temple/
/routes/datong-to-mount-hengshan/
/services/datong-charter/
```

### 活动交通

已有：

```text
露营
骑行
越野跑
攀岩
摄影
家庭
宠物
团建
装备运输清单
```

## 5. 仍缺的 Pillar

### P0

```text
/guides/chongli-ski-resorts-comparison/
```

不是“雪场之间怎么接驳”，而是：

```text
云顶 / 太舞 / 万龙 / 富龙 / 翠云山
适合谁、从哪个车站/酒店出发、雪具和住宿怎么配
```

这是崇礼内容里最明显的商业决策缺口。

### P1

```text
/guides/bashang-road-and-season-guide/
```

坝上季节、道路、封路、日出日落和住宿位置，需要单独成篇。

```text
/guides/datong-two-day-transportation/
```

现有内容偏一日游和单点交通，缺两日组合的住宿与转场结构。

```text
/guides/beijing-family-outdoor-transportation/
```

家庭、老人、儿童、安全座椅、行李和休息节奏，与服务页分开写。

```text
/guides/beijing-team-building-outdoor-transportation/
```

公司团建的集合、返程、物资、等待和多车协调。

### P2

```text
/guides/beijing-winter-hiking-transportation/
/guides/beijing-haidian-hiking-transportation/
/guides/beijing-photography-sunrise-transportation/
/guides/outdoor-safety-and-insurance/
```

## 6. 仍缺的 Cluster

### 北京徒步

```text
海淀（凤凰岭/阳台山方向）
冬季徒步
夜间返程
```

### 滑雪

```text
崇礼雪场选择对比
滑雪场 + 酒店组合
初学到进阶的雪场交通
多日滑雪转场
```

### 坝上

```text
草原天路东/西入口
坝上露营
坝上家庭出行
坝上冬季/封路
```

### 大同

```text
大同两日
云冈 + 古城组合
大同机场/高铁站接驳
```

### 活动

```text
亲子户外
团建户外
宠物友好路线
户外安全与保险
```

## 7. 最需要强化的 10 个地方

```text
1. 15 篇核心页替换模板例子
2. 7 篇补 FAQ
3. 关键事实加行内来源编号
4. 北京 7 个区域补真实入口/停车/终点节点
5. 崇礼补雪场对比 Pillar
6. 坝上补季节/道路 Pillar
7. 大同补两日行程
8. 家庭/团建从服务页升级为内容 Cluster
9. 每篇补“最后核对时间”
10. 增加真实路线照片或点位图，而不只是示意图
```

## 8. 结论

```text
内容基础：强
结构：强
差异化：强
来源：中上，但仍是页尾入口
EEAT：已建立主体，但缺作者/审稿/更新时间
路线细节：中等
Pillar / Cluster：主干完成，侧枝仍缺
```

当前最值得做的不是再加 20 篇泛文章，而是：

```text
先做 2 个 P0 内容强化：
1. 崇礼雪场对比 Pillar
2. 坝上季节/道路 Pillar

同时修 7 篇 FAQ 和 15 篇页面特有例子。
```

这样内容质量会从“完整内容库”进入“可被用户信任的本地决策站”。
