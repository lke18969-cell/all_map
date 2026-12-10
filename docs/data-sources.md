# 数据源

## 现行行政边界

| 数据源 | 覆盖 | 许可 | 说明 |
|--------|------|------|------|
| Natural Earth | 全球国家 + 一级行政 | 公有领域 | 最干净，适合底图 |
| geoBoundaries | ADM0–ADM5 | CC BY 4.0 / ODbL | 更精细，有 API |
| OpenStreetMap | 全球 | ODbL | 可通过 Geofabrik 提取 |

## 历史边界

### 全球
- [historical-basemaps](https://github.com/aourednik/historical-basemaps)：按年份 GeoJSON
- Cliopatria / Seshat：更广的历史政体
- OpenHistoricalMap：众包、矢量瓦片、天然支持时间
- Thenmap API：按日期返回 GeoJSON/SVG

### 中国历史（重点）
- **CHGIS**（China Historical GIS，哈佛 + 复旦）：秦–1911 年行政区划时间序列，权威
  - 下载：Harvard Dataverse
- 其他开源「历代疆域」矢量包（秦至清）

## LLM 辅助使用建议

- 给现有 GeoJSON 补充属性（名称、时期、简介）
- 生成故事文本与人物简介
- 生成简化示意边界（需人工校对）
- **不建议**纯靠 LLM 生成精确几何

## 数据处理流程

1. 下载原始数据
2. 用 mapshaper 简化几何
3. 添加标准属性（`name`, `year_start`, `year_end`, `description`）
4. 放入 `data/` 目录
