// All Map 最小示例
// 使用 MapLibre GL JS + 公开 GeoJSON

const map = new maplibregl.Map({
  container: 'map',
  style: {
    version: 8,
    sources: {},
    layers: [{
      id: 'background',
      type: 'background',
      paint: { 'background-color': '#e0f2fe' }
    }]
  },
  center: [0, 20],
  zoom: 1.5
});

map.on('load', () => {
  // 加载简化国家边界（示例用公开数据）
  map.addSource('countries', {
    type: 'geojson',
    data: 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson'
  });

  map.addLayer({
    id: 'countries-fill',
    type: 'fill',
    source: 'countries',
    paint: {
      'fill-color': '#94a3b8',
      'fill-opacity': 0.4
    }
  });

  map.addLayer({
    id: 'countries-line',
    type: 'line',
    source: 'countries',
    paint: {
      'line-color': '#334155',
      'line-width': 1
    }
  });

  // 点击高亮
  map.on('click', 'countries-fill', (e) => {
    const name = e.features[0].properties.name || e.features[0].properties.ADMIN || '未知';
    new maplibregl.Popup()
      .setLngLat(e.lngLat)
      .setHTML(`<strong>${name}</strong><br><small>点击示例</small>`)
      .addTo(map);
  });

  map.on('mouseenter', 'countries-fill', () => {
    map.getCanvas().style.cursor = 'pointer';
  });
  map.on('mouseleave', 'countries-fill', () => {
    map.getCanvas().style.cursor = '';
  });
});
