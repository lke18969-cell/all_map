# All Map · 全球历史地图平台

一个基于 **GeoJSON + MapLibre GL JS** 的可交互全球地图基座，用于展示人物生平历程、地理故事变迁、地方历史等多维内容。

支持现行行政区划与多个历史时期的地区划分切换，并可叠加时间轴驱动的事件与轨迹。

## 特性

- 全球与区域级行政边界（现行 + 历史）
- 时间轴滑块切换历史版图
- 人物生平轨迹（点 + 路径 + 时间）
- 区域 / 事件点击弹出故事与地方史
- 图层控制与多主题支持
- 适合后续用 Grok Build 迭代开发

## 快速开始

1. 查看 `docs/architecture.md` 了解完整方案
2. 查看 `docs/data-sources.md` 获取数据
3. 运行 `src/starter` 中的最小示例
4. 按 `docs/roadmap.md` 迭代

## 技术栈

- 前端：MapLibre GL JS（首选） / Leaflet
- 数据：GeoJSON / TopoJSON
- 工具：mapshaper、QGIS、tippecanoe（可选）

## 许可

MIT
