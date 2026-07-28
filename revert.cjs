const fs = require('fs');
const files = [
  'src/pages/Dashboard/index.jsx',
  'src/pages/Charts/index.jsx',
  'src/pages/Countries/index.jsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.split(">\\n<Box component={motion.div} variants={itemVariants} sx={{ height: '100%' }}>").join(" component={motion.div} variants={itemVariants}>");
  fs.writeFileSync(file, content);
});
console.log('Reverted correctly');
