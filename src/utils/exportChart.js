import Plotly from 'plotly.js/dist/plotly';
import dayjs from 'dayjs';

export const exportChartToPNG = async (chartId, filename) => {
  const chartElement = document.getElementById(chartId);
  if (!chartElement) {
    throw new Error('Chart element not found');
  }

  const dateStr = dayjs().format('YYYY-MM-DD');
  const safeFilename = filename.endsWith('.png') ? filename.replace('.png', '') : filename;
  
  // Set white background to avoid transparent issues when downloaded
  const currentBg = chartElement.layout.paper_bgcolor;
  const currentPlotBg = chartElement.layout.plot_bgcolor;

  // Temporarily update layout for export
  await Plotly.relayout(chartElement, {
    paper_bgcolor: '#ffffff',
    plot_bgcolor: '#ffffff'
  });

  try {
    await Plotly.downloadImage(chartElement, {
      format: 'png',
      width: 1920,
      height: 1080,
      filename: `${safeFilename}-${dateStr}`
    });
  } finally {
    // Revert to original background
    await Plotly.relayout(chartElement, {
      paper_bgcolor: currentBg,
      plot_bgcolor: currentPlotBg
    });
  }
};
