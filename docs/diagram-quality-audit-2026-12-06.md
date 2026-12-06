# zjkcar 矢量插图质量与缺口审计

Date: 2026-12-06

## 1. 范围

当前站内共有：

```text
地图 SVG：8
说明图 SVG：10（5 组 × 中英）
合计：18 个独立 SVG
```

说明图页面：

```text
/guides/beijing-charter-pricing-guide/
/guides/beijing-to-chongli-train-vs-charter/
/guides/beijing-ski-equipment-transportation/
/guides/hiking-trip-return-transportation/
/guides/beijing-family-outdoor-transportation/
```

中文和英文各一套。

## 2. 质量回查

### 通过

```text
10 / 10 说明图可独立渲染
无大面积黑色填充
无缺失 title / desc
图片有 alt
图在正文顶部
桌面 / 移动端使用同一 SVG
```

本轮已重新渲染全部 10 个说明图，尺寸均为：

```text
920 × 440
```

### 评分

```text
构图清晰度：8.0 / 10
信息层级：8.0 / 10
与正文贴合度：8.5 / 10
视觉丰富度：6.8 / 10
可访问性：8.5 / 10
整体：7.9 / 10
```

## 3. 当前插图的优点

```text
不是装饰图，而是解释结构
每张图只解决一个决策问题
不伪造价格和里程
与正文的 The Author's Take 一致
中英文分别生成
```

具体：

- 费用图解释“报价由什么构成”
- 决策树解释“高铁还是包车”
- 装载图解释“坐得下不等于装得下”
- 环线/线性图解释“终点接应”
- 家庭图解释“同行者结构改变车型”

## 4. 当前插图的不足

### 4.1 文本偏多

五张图都偏“信息卡片”，图标和形状较少。  
优点是不会误导，缺点是视觉记忆点不够强。

建议下一轮加入：

```text
车辆轮廓
雪板 / 背包 / 婴儿车简笔轮廓
时间轴刻度
箭头与分叉的视觉权重
```

### 4.2 家庭图还不够“分支”

当前家庭图是四段线性流程：

```text
同行者 → 装备 → 换乘 → 车辆
```

但真正的决策是分支：

```text
有婴儿车 / 无婴儿车
有老人 / 无老人
公共交通可达 / 不可达
```

建议重画为决策树，而不是流程图。

### 4.3 滑雪装载图缺车辆空间

当前是四张分类卡，没有真正显示：

```text
后备箱
后排座椅
雪板长度
行李堆叠
```

建议加一个车辆俯视图或后备箱剖面图。

### 4.4 费用图没有“可变量”关系

现在是四行结构，但没有表达：

```text
人数增加 → 车型变化
等待增加 → 成本变化
多日 → 司机住宿变化
```

建议加一条“变量 → 成本”的箭头。

## 5. 还需要补充的插图

### P0

| 页面 | 建议插图 |
|---|---|
| [团建户外交通](/guides/beijing-team-building-outdoor-transportation/) | 多车协同图：集合点、车长、物资车、返程点名 |
| [日出摄影交通](/guides/beijing-photography-sunrise-transportation/) | 凌晨时间轴：出发、到达、步行、日出、等待、返程 |
| [冬季徒步交通](/guides/beijing-winter-hiking-transportation/) | 日照 / 最晚折返 / 天黑 / 接应时间轴 |
| [机场火车站接送](/services/beijing-station-airport-transfer/) | 到达接驳流程：航班/车次 → 出口 → 装车 → 酒店/雪场 |
| [崇礼酒店到雪场](/guides/chongli-hotel-to-ski-resorts/) | 住宿—雪场矩阵：城区、太子城、雪场小镇、各雪场 |

### P1

| 页面 | 建议插图 |
|---|---|
| [坝上季节与道路](/guides/bashang-road-and-season-guide/) | 季节 / 道路 / 摄影窗口日历 |
| [大同两日](/guides/datong-two-day-transportation/) | 两日路线与住宿节点图 |
| [北京到大同](/routes/beijing-to-datong/) | 路线图 + 公里数 + 两日节点 |
| [北京到张家口](/routes/beijing-to-zhangjiakou/) | 路线图 + 崇礼/坝上分叉 |
| [张家口站到崇礼](/routes/zhangjiakou-station-to-chongli/) | 高铁站—酒店—雪场三段图 |

### P2

```text
户外安全与保险：责任边界流程图
包车服务流程：询价 → 确认 → 出发 → 返程
露营 / 骑行 / 摄影装备装载图
宠物与儿童安全座椅检查图
```

## 6. 优先级建议

```text
第一批：团建多车图 + 日出时间轴 + 冬季折返时间轴
第二批：机场/车站接驳流程 + 崇礼住宿—雪场矩阵
第三批：坝上季节图 + 大同/张家口路线图
```

## 7. 结论

```text
现有 5 组说明图：可用，结构正确，无黑色块
视觉表现：中等偏上，但仍偏文字卡片
下一步：先补 P0 的 5 张，再回头把家庭图和滑雪装载图做成真正的空间/分支图
```
