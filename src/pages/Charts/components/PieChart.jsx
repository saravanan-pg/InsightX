import { useTheme } from '@mui/material';
import React, { memo } from 'react';
import BaseChart from './BaseChart';

const PieChart = memo(({ labels, values, title, donut = true, chartId }) => {
  const theme = useTheme();
  const plotData = React.useMemo(() => [{
    labels: labels,
    values: values,
    type: 'pie',
    hole: donut ? 0.4 : 0,
    textinfo: 'percent',
    hoverinfo: 'label+percent+value',
    marker: {
      colors: [theme.palette.primary.main, theme.palette.secondary.main, theme.palette.warning.main, theme.palette.info.main, theme.palette.error.main, theme.palette.success.main]
    }
  }], [labels, values, donut, theme.palette]);

  const layout = React.useMemo(() => ({
    title: { text: title, font: { size: 14 } },
    showlegend: true,
    legend: { orientation: 'h', y: -0.2 },
    margin: { t: 40, r: 20, l: 20, b: 50 },
    xaxis: { showgrid: false, zeroline: false, showticklabels: false },
    yaxis: { showgrid: false, zeroline: false, showticklabels: false }
  }), [title]);

  return (
    <BaseChart 
      chartId={chartId}
      data={plotData}
      layout={layout} 
    />
  );
});

export default PieChart;
