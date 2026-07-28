import React, { lazy, Suspense, memo } from 'react';
import LoadingState from '../../../components/common/LoadingState';
import { useTheme } from '@mui/material';

// Dynamically import Plot to heavily reduce initial bundle size
const Plot = lazy(() => import('react-plotly.js'));

const BaseChart = memo(({ data, layout, config, style, chartId }) => {
  const theme = useTheme();

  const defaultLayout = {
    autosize: true,
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    font: { family: 'Inter, sans-serif', color: theme.palette.text.secondary },
    margin: { t: 40, r: 20, l: 60, b: 50 },
    xaxis: { showgrid: false, zeroline: false },
    yaxis: { showgrid: true, gridcolor: theme.palette.divider, zeroline: false },
    ...layout
  };

  const defaultConfig = {
    displayModeBar: 'hover',
    displaylogo: false,
    responsive: true,
    ...config
  };

  return (
    <Suspense fallback={<LoadingState variant="chart" />}>
      <Plot
        divId={chartId}
        data={data}
        layout={defaultLayout}
        config={defaultConfig}
        useResizeHandler={true}
        style={{ width: '100%', height: '100%', ...style }}
      />
    </Suspense>
  );
});

export default BaseChart;
