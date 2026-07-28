import React, { memo } from 'react';
import BaseChart from './BaseChart';


const LineChart = memo(({ data, title, chartId }) => {

  const plotData = React.useMemo(() => data.map((series) => ({
    x: series.x,
    y: series.y,
    type: 'scatter',
    mode: 'lines+markers',
    name: series.name,
    line: { width: 3 },
    marker: { size: 6 }
  })), [data]);

  const layout = React.useMemo(() => ({
    title: { text: title, font: { size: 14 } },
    showlegend: true,
    legend: { orientation: 'h', y: -0.2 }
  }), [title]);

  return (
    <BaseChart 
      chartId={chartId}
      data={plotData}
      layout={layout} 
    />
  );
});

export default LineChart;
