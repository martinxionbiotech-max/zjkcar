# zjkcar 全站深度审计与评分

Date: 2026-12-06  
Scope: 196 sitemap pages / 197 HTML files / 91 Chinese + 91 English articles  
Mode: live + build audit  
Live: https://zjkcar.com/

## 1. Executive Summary

```text
总评分：86 / 100
等级：B+ / Good
结论：内容与 SEO 基础强，已达可索引、可 AIO 读取的站点水平；
但商业上线仍被法律页缺失（P0）阻断。
```

两套判断要分开：

```text
内容与搜索质量：86 / 100
商业上线准备度：68 / 100
```

主要阻断：

```text
/privacy/ 404
/terms/ 404
/refund/ 404
```

这是旅行/包车商业站的 P0，不是“细节优化”。

## 2. 实测基线

```text
Sitemap pages：196
HTML files：197（含 404）
Markdown mirrors：196
中文文章：91
英文文章：91
Schema Article：182
FAQPage：182
Service：48
hreflang pages：196
dist size：15 MB
```

Live:

```text
HTTP/2 200
sitemap-0.xml：196 loc
llms.txt：57,887 bytes（与 dist 一致）
robots.txt：存在
404：返回 404
```

构建与站点扫描：

```text
BUILD=0
Missing title/description/canonical：0
H1 != 1：0
Duplicate titles：0
Title >60：0
Description >160：0
Broken links：0
Orphan pages：0
Sitemap mismatch：0
JSON-LD parse errors：0
hreflang missing targets：0
```

## 3. 评分表

| 维度 | 权重 | 分数 | 加权 |
|---|---:|---:|---:|
| Completeness | 15 | 84 | 12.6 |
| SEO (technical) | 20 | 94 | 18.8 |
| AIO / machine readability | 15 | 90 | 13.5 |
| Data / Entity consistency | 10 | 93 | 9.3 |
| Originality | 25 | 78 | 19.5 |
| Subjective insight | 10 | 86 | 8.6 |
| Content depth | 5 | 78 | 3.9 |
| **Total** | **100** |  | **86.2** |

四舍五入：

```text
86 / 100
```

## 4. 分维证据

### 4.1 Completeness — 84

通过：

```text
196/196 sitemap
196 Markdown mirrors
0 broken internal links
0 orphan pages
所有文章都有页面
所有文章都有标题/描述/canonical
```

扣分：

```text
9 个图片缺 alt（3 个英文页面，每页 3 张）
5 篇英文文章 <600 words
24 篇英文页面 300–800 words
/privacy/、/terms/、/refund/ 缺失
```

缺 alt 的页面：

```text
/en/guides/zhangbei-grassland-hiking
/en/guides/chongli-hotel-to-ski-resorts
/en/guides/zhangjiakou-hiking-transportation
```

### 4.2 SEO (technical) — 94

通过：

```text
Title 唯一：100%
Description 唯一：100%
Title >60：0
Description >160：0
Canonical：全部自指
H1：全部恰好 1 个
Sitemap：196/196
hreflang：196/196，无缺失目标
JSON-LD：解析错误 0
OG/Twitter：存在
robots.txt：存在
```

扣分：

```text
https://www.zjkcar.com/ 返回 200，而不是 301 到裸域
```

规范上 canonical 已指向 `https://zjkcar.com/`，但 www 仍是可访问重复入口。

### 4.3 AIO / machine readability — 90

通过：

```text
llms.txt：57,887 bytes
llms-full.txt：2.9 MB
Markdown mirrors：196
llms.txt 链接：196
llms.txt 缺失链接：0
```

扣分：

```text
没有验证 Accept: text/markdown 协商
没有检查 Content-Signal / Link: describedby
AI bot 规则只有通配 Allow
```

目前是“LLM 文件型 AIO”，不是完整的 Markdown 协商型 AIO。

### 4.4 Data / Entity consistency — 93

通过：

```text
TravelAgency：196
LocalBusiness：196
WebSite：196
Article：182
BreadcrumbList：182
FAQPage：182
Service：48
重复 schema：0
JSON-LD 解析错误：0
```

实体信息：

```text
法人名称
地址
电话
邮箱
服务区域
```

均一致。

扣分：

```text
没有 privacy/terms/refund 页面，商业实体可信度链不完整
```

### 4.5 Originality — 78

可测部分：

```text
中文文章：91
英文文章：91
标题重复：0
Schema 页面重复：0
内部 orphan：0
```

限制：

```text
仓库中没有外部 source archive，
无法按 scorecard 的 4-gram Jaccard 对全部内容做源重合计算。
```

因此 78 是“保守评分”，不是对外部原创性的最终证明。  
英文正文仍有翻译/编辑混合痕迹，不能按“100% 英文原创”计。

### 4.6 Subjective insight — 86

通过：

```text
91/91 中文文章有 The Author's Take
91/91 英文文章有 The Author's Take
```

文章不是纯信息搬运，普遍包含：

```text
明确判断
反常识纠正
边界条件
情景推演
```

扣分：

```text
英文部分仍有模板化句式和翻译腔
部分服务页的判断强度低于核心指南
```

### 4.7 Content depth — 78

中文：

```text
最小：770 CJK
中位：4,366 CJK
p10：866 CJK
<600 CJK：0
```

英文：

```text
正文词数：196,639
中位：3,034 words
最小：576 words
<600 words：5 篇
300–800 words：24 篇
Flesch：41.1
>60 words 句子：0.77%
```

内容深度整体不薄，但英文短页和部分服务页仍拉低分数。

## 5. P0 / P1 / P2

### P0 — 阻断商业上线

```text
1. /privacy/ 404
2. /terms/ 404
3. /refund/ 404
```

旅行/包车业务涉及个人信息、报价、退款和合同边界，没有这三页不适合正式投放商业流量。

### P1 — 重要

```text
1. www.zjkcar.com 返回 200，未 301 到裸域
2. 3 个英文页面共 9 张图片缺 alt
3. 5 篇英文文章 <600 words
4. 英文 heading case 仍混用：
   sentence case 1,858
   title case 1,136
5. 英文模板句仍偏多：
   if the… 442
   if you… 323
   do not… 258
```

### P2 — 改进

```text
1. 验证 Markdown negotiation
2. 增加 AI bot 明确规则 / Content-Signal
3. 24 篇 300–800 words 英文页统一扩写
4. 英文图片地图仍使用中文 SVG 标签
5. 继续压缩翻译腔和长句
```

## 6. B2B 评价

商务包车垂直已经建立：

```text
商务总指南
北京商务
张家口 / 崇礼商务
大同商务
会议 / 展会
企业团建
客户访问
机场商务接送
三城路演
```

B2B 结构：

```text
Pillar → 城市 → 场景
```

优点：

```text
有明确服务对象
有机场 / 会议 / 多城场景
有报价变量和行程 brief
有 FAQ 与作者判断
```

缺口：

```text
没有在线询价表单 / CRM 入口
没有隐私政策与条款支撑表单收集
```

## 7. 最终结论

```text
内容与 SEO：86 / 100
商业上线准备度：68 / 100
```

建议：

```text
先补 privacy / terms / refund
再修 www 301 和 9 张 alt
然后处理 5 篇英文短页
```

在这些完成前，不建议把站点作为正式商业投放落地页。

## 8. 复跑命令

```bash
cd /root/.openclaw/workspace/repos/zjkcar
npm run build
python3 /root/.openclaw/agents/main/agent/workshop-skills/website-audit/scripts/site_scan.py dist --old-domain zjkcar.com
curl -sS -I https://zjkcar.com/
curl -sS -o /dev/null -w '%{http_code}\n' https://www.zjkcar.com/
curl -sS -o /dev/null -w '%{http_code}\n' https://zjkcar.com/privacy/
```
