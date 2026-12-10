# Data Directory

将处理好的 GeoJSON 文件放在此。

## 建议结构

```
data/
├── current/
│   └── countries.geojson
├── historical/
│   ├── world_1900.geojson
│   └── china/
└── content/
    ├── people/
    └── events/
```

## 属性规范建议

```json
{
  "name": "区域名称",
  "year_start": 1800,
  "year_end": 1900,
  "description": "简短描述",
  "story": "详细故事或地方史文本"
}
```
