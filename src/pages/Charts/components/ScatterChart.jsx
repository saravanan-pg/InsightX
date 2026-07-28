import { useTheme } from '@mui/material';
import React, { memo } from 'react';
import BaseChart from './BaseChart';

const ScatterChart = memo(({ data, title, xTitle, yTitle, chartId }) => {
  const theme = useTheme();
  const plotData = React.useMemo(() => data.map(series => ({
    x: series.x,
    y: series.y,
    mode: 'markers',
    type: 'scatter',
    name: series.name,
    text: series.text, // For tooltips
    marker: {
      size: series.size || 10,
      sizemode: 'area',
      sizeref: 2 * Math.max(...(series.size || [10])) / (40**2),
      sizemin: 4,
      color: series.color || theme.palette.primary.main,
      opacity: 0.7,
      line: { width: 1, color: theme.palette.background.paper }
    }
  })), [data, theme.palette]);

  const layout = React.useMemo(() => ({
    title: { text: title, font: { size: 14 } },
    xaxis: { title: xTitle, showgrid: true },
    yaxis: { title: yTitle, showgrid: true },
    showlegend: true,
    legend: { orientation: 'h', y: -0.2 }
  }), [title, xTitle, yTitle]);

  return (
    <BaseChart 
      chartId={chartId}
      data={plotData}
      layout={layout} 
    />
  );
});

export default ScatterChart;
