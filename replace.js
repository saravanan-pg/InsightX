const fs = require('fs');

function replaceInFile(filePath) {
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

  if (content !== original) {
    // Check if useTheme is imported
    if (!content.includes('useTheme')) {
        content = content.replace("from '@mui/material';", "useTheme,\n} from '@mui/material';");
    }
    
    // Check if theme is defined
    if (!content.includes('const theme = useTheme()') && !content.includes('const theme=useTheme()')) {
        content = content.replace(/const (\w+) = \(\) => {/, "const $1 = () => {\n  const theme = useTheme();");
        // For memoized components like LineChart
        content = content.replace(/const (\w+) = memo\(\(\{(.*?)\}\) => {/, "const $1 = memo(({$2}) => {\n  const theme = useTheme();");
    }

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
