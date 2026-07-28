const fs = require('fs');

function replaceInFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  content = content.replace(/color="#2563EB"/g, 'color={theme.palette.primary.main}');
  content = content.replace(/color="#14B8A6"/g, 'color={theme.palette.secondary.main}');
  content = content.replace(/color="#F59E0B"/g, 'color={theme.palette.warning.main}');
  content = content.replace(/color="#8B5CF6"/g, 'color={theme.palette.info.main}');
  
  content = content.replace(/color: '#2563EB'/g, 'color: theme.palette.primary.main');
  content = content.replace(/color: '#14B8A6'/g, 'color: theme.palette.secondary.main');
  content = content.replace(/color: '#F59E0B'/g, 'color: theme.palette.warning.main');
  content = content.replace(/color: '#8B5CF6'/g, 'color: theme.palette.info.main');
  
  content = content.replace(/fillcolor: 'rgba\(37, 99, 235, 0.1\)'/g, 'fillcolor: theme.palette.mode === \\"dark\\" ? \\"rgba(37, 99, 235, 0.2)\\" : \\"rgba(37, 99, 235, 0.1)\\"');
  
  // also replace colors in the PieChart.jsx array
  content = content.replace(/'#2563EB', '#14B8A6', '#F59E0B', '#8B5CF6', '#EF4444', '#10B981'/g, 'theme.palette.primary.main, theme.palette.secondary.main, theme.palette.warning.main, theme.palette.info.main, theme.palette.error.main, theme.palette.success.main');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated', filePath);
  }
}

replaceInFile('src/pages/Dashboard/index.jsx');
replaceInFile('src/pages/Countries/index.jsx');
replaceInFile('src/pages/Countries/components/ComparisonSection.jsx');
replaceInFile('src/pages/Charts/index.jsx');
replaceInFile('src/pages/Charts/components/PieChart.jsx');
replaceInFile('src/pages/Charts/components/ScatterChart.jsx');
