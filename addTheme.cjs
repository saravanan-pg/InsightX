const fs = require('fs');

function addTheme(filePath, hookInsert) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  if (!content.includes('useTheme')) {
    if (content.includes("from '@mui/material';")) {
      content = content.replace("from '@mui/material';", ", useTheme } from '@mui/material';");
    } else {
      content = "import { useTheme } from '@mui/material';\n" + content;
    }
    
    content = content.replace(hookInsert, hookInsert + '\n  const theme = useTheme();');
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Added useTheme to', filePath);
  }
}

addTheme('src/pages/Charts/components/PieChart.jsx', 'const PieChart = memo(({ labels, values, title, donut = true }) => {');
addTheme('src/pages/Countries/components/ComparisonSection.jsx', 'const ComparisonSection = () => {');
addTheme('src/pages/Charts/components/ScatterChart.jsx', 'const ScatterChart = memo(({ data, title, xTitle, yTitle }) => {');

