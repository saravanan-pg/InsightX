import React, { memo } from 'react';
import BaseChart from './BaseChart';

const HeatmapChart = memo(({ zData, xLabels, yLabels, title, chartId }) => {
  const plotData = React.useMemo(() => [{
    z: zData,
    x: xLabels,
    y: yLabels,
    type: 'heatmap',
    colorscale: 'Blues',
    showscale: true
  }], [zData, xLabels, yLabels]);

  const layout = React.useMemo(() => ({
    title: { text: title, font: { size: 14 } },
    margin: { t: 40, r: 20, l: 80, b: 50 }
  }), [title]);

  return (
    <BaseChart
      chartId={chartId}
      data={plotData}
      layout={layout}
    />
  );
});

export default HeatmapChart;
