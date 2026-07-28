import React, { memo } from 'react';
import BaseChart from './BaseChart';

const BarChart = memo(({ data, title, orientation = 'v', barmode = 'group', chartId }) => {
  const plotData = React.useMemo(() => data.map(series => ({
    x: orientation === 'v' ? series.x : series.y,
    y: orientation === 'v' ? series.y : series.x,
    type: 'bar',
    orientation: orientation,
    name: series.name,
    marker: series.color ? { color: series.color } : undefined
  })), [data, orientation]);

  const layout = React.useMemo(() => ({
    title: { text: title, font: { size: 14 } },
    barmode: barmode,
    showlegend: data.length > 1,
    legend: { orientation: 'h', y: -0.2 }
  }), [title, barmode, data.length]);

  return (
    <BaseChart
      chartId={chartId}
      data={plotData}
      layout={layout}
    />
  );
});

export default BarChart;
