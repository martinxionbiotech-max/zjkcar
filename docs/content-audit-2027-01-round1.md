# zjkcar 内容审计 Round 1 — 2027-01-02

基于 `docs/deep-content-audit-2027-01-02.md` 的修复清单，本轮执行了第 1、2、4、5、6 项。
（第 3 项证据升级、第 7 项加厚薄页、第 8 项数字密度尚未执行。）

## 1. 本轮修复

```text
1. 删除公开页面上的内部编辑说明
   - 删除 Editorial and Publishing Notes / 编辑与发布说明 等整节
   - 删除残留的 <图片建议>、Editor's note、target URL 说明、发布前核实清单
   - 72 页受影响，dist 中内部说明关键字 = 0

2. 修正英文站 locale 内链
   - 16 个英文页面 186 条内链改为 /en/...（索引页 130 条 + 详情页 55 条 + 1 条）
   - 英文 ArticleCard 的 entry.data.slug 统一加 /en 前缀
   - 英文站 BrandLogo（header + footer）改为 /en/
   - 英文页正文指向中文 URL = 0

4. 去掉模板化立场块
   - 61 页中文重复立场块重写为页面专用内容（8 组、最大相似度 0.94 → 0.39）
   - 全部 91 页中文标题由 The Author's Take 改为 编辑组观点，
     英文小标签 Position / Reasoning / Simulation / Disclosure 全部清掉
   - 8 页英文重复立场块重写（>0.5 的 13 对 → 0 对）

5. 补 description 长度
   - 89 篇内容页 + 27 个静态/枢纽/法律页重写 description
   - 中文 60–80 字、英文 140–155 字符：210 / 210 达标（修复前 116 条越界）

6. 加文章级署名与发布日期
   - 182 个文章页加 "By the ZJK Outdoor Transit editorial team · Published YYYY-MM-DD"
     / "由 ZJK Outdoor Transit 编辑组整理 · 发布 YYYY-MM-DD"
```

## 2. 修复后复测

```text
sitemap / HTML：210 / 210
内部编辑说明页：0
英文页指向中文 URL：0
orphan：0（修复前 11）
unreachable from home：0（修复前 34）
broken internal links：0
title >60：0
description out of range：0 / 210（修复前 116 / 210）
llms.txt 覆盖：210 / 210；markdown sidecar：210 / 210
文章署名：182 / 182

中文立场块最大两两相似度：0.39（修复前 0.94；>0.5 的 263 对 → 0）
英文 The Author's Take 最大相似度：0.50（>0.5 的 13 对 → 0）

内容页正文中位（91 页 / 语言）：
  中文 4,373 汉字（修复前 4,579）
  英文 3,082 words（修复前 3,135）
  下降来自删掉公开的内部说明（每页约 7–8% 文本）

5-gram（<main>）：
  中文最高 0.185，>0.12 的页对 2（修复前 17）
  英文最高 0.172，>0.12 的页对 8（修复前 8）
```

## 3. 评分复算（同一权重）

```text
准确性 25%：6.5 → 7.0
内容深度 20%：7.5 → 7.5
原创性 15%：7.0 → 8.0
读者价值 15%：6.0 → 7.5
结构与内链 10%：4.5 → 9.0
证据 10%：4.5 → 4.5（未动）
覆盖面 5%：8.5 → 8.5
综合：6.4 → 7.4 / 10（估算）
```

## 4. 仍开放

```text
- 证据仍只有 9 个政府门户首页，0 条行内引用（第 3 项）
- 英文 21 / 91、中文 2 / 91 内容页 <1,000 单位（第 7 项）
- 数字 token 密度 6–12 / 1,000 单位，checklist 多（第 8 项）
- 所有文章 date 仍集中在 2026-12-05/06；本次仅把 date 显示出来，未做逐篇重核
```
