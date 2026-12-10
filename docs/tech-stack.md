# 技术选型

## 前端地图库

### 首选：MapLibre GL JS
- 开源、WebGL、高性能
- 天然支持矢量瓦片与过滤表达式
- 适合时间轴与大量多边形
- 官方有 time slider 示例

### 备选：Leaflet
- 更轻、上手更快
- GeoJSON 支持好
- 插件丰富（如 Leaflet.timeline）

### 3D（可选）
- CesiumJS
- MapLibre globe 投影

## 数据格式
- 主格式：GeoJSON
- 可选：TopoJSON（更小体积）
- 大规模：矢量瓦片（.pbf）

## 工具链
- 简化：[mapshaper.org](https://mapshaper.org)
- 编辑：QGIS
- 瓦片：tippecanoe
- 构建：纯静态或 Vite / 简单构建

## 为什么不推荐纯 SVG
- 全球详细边界性能差
- 缺乏标准缩放/平移/图层管理
- 可作为导出或示意图补充
