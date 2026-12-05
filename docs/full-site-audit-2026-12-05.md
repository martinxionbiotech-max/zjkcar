# zjkcar 全站回查审计与评价

Date: 2026-12-05  
Repo: `/root/.openclaw/workspace/repos/zjkcar`  
Build: `npm run build`  
Scan: `website-audit/scripts/site_scan.py dist --old-domain zjkcar.com`

## 1. 结论先行

```text
技术结构：通过
内容深度：强
内链与去重：强
Pillar / Cluster：已形成
权威来源：严重不足
AIO：缺失
线上部署：未完成
```

综合评分：

```text
技术完整性：9.5 / 10
内容深度：9.2 / 10
结构清晰度：9.0 / 10
内链：9.0 / 10
去重：9.5 / 10
权威来源：2.0 / 10
AIO：1.0 / 10
上线准备度：6.8 / 10
```

当前判断：

**可以作为内容站基础版本，但不能直接作为完成品上线。**  
内容本身不差，主要缺口是来源、FAQ/结构化数据、AIO 和线上部署。

## 2. 站点规模

```text
HTML files：70
Sitemap pages：69
404 page：1
Content articles：62
Static pages：7
```

页面构成：

```text
文章：62
服务 / 路线 / 指南 / 目的地 Hub：4
首页：1
关于：1
联系：1
404：1
```

Schema 统计：

```text
Organization：69
Article：62
BreadcrumbList：62
CollectionPage：4
WebSite：1
```

## 3. 技术回查

```text
BUILD=0
```

```text
Title >60：0
Description >160：0
Missing title/description/canonical：0
H1 != 1：0
Duplicate titles：0
Broken links：0
Orphan pages：0
Hreflang missing targets：OK
Sitemap/page mismatch：0
JSON-LD parse errors：0
```

Sitemap：

```text
69 URLs
```

`404.html` 不在 sitemap 中，属于预期行为。

`site_scan` 的 `old-domain` 提示是把 `zjkcar.com` 自身链接列为旧域名提示，不是断链。

## 4. 内容规模与结构

```text
Content articles：62
CJK 字符：798–7,843
中位数：4,916
平均：4,454
H2：最少 6，平均 11.2
内链：最少 5，平均 8.8
```

内容类型：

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

评价：

- 内容深度明显高于普通地区包车站。
- 每篇都有明确结构和足够正文，没有“300 字空页”。
- 内容类型覆盖服务、路线、地区、活动和决策。
- 目前更像“完整内容库”，而不是“少量落地页”。

## 5. 内容重复与差异

5-gram 相似度：

```text
最高：0.177
≥0.35 的页面对：0
```

高相似对：

```text
怀柔 / 延庆：0.177
房山 / 门头沟：0.155
怀柔 / 延庆：0.135
密云 / 怀柔：0.130
沽源 / 丰宁：0.113
```

评价：

```text
去重不是当前问题。
```

这批内容不是复制粘贴型页面，区域文章之间的相似度仍在可接受范围。

## 6. FAQ 覆盖

按 H2/H3 标题识别，含 FAQ / 常见问题：

```text
有 FAQ：55 / 62
没有 FAQ：7
```

缺少 FAQ 的页面：

```text
/guides/beijing-outdoor-transportation/
/routes/beijing-to-chongli-skiing/
/services/hiking-trailhead-pickup/
/guides/hiking-trip-return-transportation/
/destinations/grassland-sky-road/
/guides/beijing-hiking-routes-transportation/
/routes/beijing-to-datong/
```

其中 `/guides/beijing-outdoor-transportation/` 与 `/guides/beijing-hiking-routes-transportation/` 是重要 Pillar，优先补。

## 7. 外部来源

```text
外部链接总数：0
有外部来源的文章：0 / 62
```

这是全站最大的编辑质量问题。

涉及以下内容时尤其需要来源：

```text
道路和景区开放状态
铁路 / 机场接驳
雪场运营与交通管制
景区停车与入口
季节性天气和道路条件
```

建议每篇至少补 2–4 个真实来源：

```text
当地文旅 / 交通官方公告
景区官方交通页
铁路 / 机场官方信息
道路管理或天气部门
```

## 8. Pillar / Cluster 架构

已形成：

```text
北京户外交通总览
北京徒步路线与接驳
北京滑雪 / 崇礼
坝上草原
大同周边
户外装备运输
```

已新增的 P0 / P1 页面：

```text
/guides/beijing-ski-transportation/
/guides/bashang-grassland-transportation/
/guides/datong-transportation/
/guides/beijing-pinggu-hiking-transportation/
/guides/chongli-ski-resort-transfer/
/guides/bashang-grassland-multi-day-transportation/
/guides/datong-yungang-grottoes-transportation/
/guides/beijing-shunyi-tongzhou-outdoor-transportation/
/guides/beijing-to-chongli-train-vs-charter/
/guides/chongli-ski-gear-rental-and-transport/
/guides/bashang-photography-transportation/
/guides/datong-ancient-city-transportation/
/guides/outdoor-gear-transport-checklist/
```

评价：

```text
Pillar 层已经建立
Cluster 覆盖明显改善
仍需补来源、FAQ 和结构化数据
```

## 9. AIO / 机器可读层

当前：

```text
llms.txt：缺失
llms-full.txt：缺失
Markdown mirrors：缺失
```

这是明显的 AIO 缺口。

建议补：

```text
/llms.txt
/llms-full.txt
/markdown/<slug>/index.md
```

## 10. 视觉与响应式

已做 9 个关键路由的 1440 / 390 检查：

```text
horizontal overflow：0
H1：全部 1
broken images：0
```

当前视觉资产：

```text
SVG 地图：8
独立图标：22
OG 图：SVG + PNG
favicon / logo / 404
Topo / MountainRidge / RouteMap / ElevationProfile
```

评价：

```text
视觉语言已经统一
响应式基础通过
```

未覆盖：

```text
Safari / iOS 真机
Lighthouse 性能评分
像素级设计稿对比
```

## 11. 线上与业务阻塞

### 域名

```text
zjkcar.com：DNS 无法解析
www.zjkcar.com：DNS 无法解析
```

### 部署

```text
Cloudflare Pages / 线上部署：未验证
线上 200 / 图片加载 / 跳转：未验证
```

### 联系信息

```text
booking@zjkcar.com：占位邮箱
真实邮箱 / 微信 / 电话：未提供
```

## 12. 问题优先级

### P0 — 上线前必须处理

```text
1. zjkcar.com DNS 与部署
2. 真实联系方式替换
3. 62 篇文章补外部来源
4. 补 llms.txt / llms-full.txt / Markdown mirrors
```

### P1 — 内容质量

```text
5. 7 篇文章补 FAQ
6. 有 FAQ 的页面增加 FAQPage schema
7. service / commercial 页增加 Service schema
8. 两个核心 Pillar 补 FAQ 和来源
```

### P2 — 体验与运营

```text
9. robots.txt
10. 页面级 OG image
11. 首页与文章页最终截图 QA
12. Safari / iOS 真机检查
13. 接入统计与转化事件
```

## 13. 最终评价

```text
内容基础：好
技术结构：好
内链与去重：好
权威性：弱
AIO：缺失
上线完成度：低
```

当前不是“需要重写内容”的阶段，而是：

```text
补证据
补 FAQ / schema
补 AIO
完成部署
```

完成 P0 后，站点可以从“可构建内容站”进入“可上线商业站”。
