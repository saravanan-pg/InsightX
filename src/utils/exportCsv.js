import dayjs from 'dayjs';

export const exportCsv = (filename, data, columns) => {
  if (!data || data.length === 0) {
    throw new Error('No data available to export');
  }

  // Use provided columns or extract keys from the first object
  const cols = columns || Object.keys(data[0]).map(key => ({
    header: key,
    key: key
  }));

  // Create CSV header
  const headerRow = cols.map(c => `"${c.header.replace(/"/g, '""')}"`).join(',');

  // Create rows
  const rows = data.map(row => {
    return cols.map(c => {
      let val = row[c.key];
      
      if (val === null || val === undefined) {
        val = '';
      } else if (val instanceof Date) {
        val = dayjs(val).format('YYYY-MM-DD HH:mm:ss');
      } else if (typeof val === 'object') {
        // e.g. handle case where country is an object like { label: 'India', value: 'IND' }
        if (val.label) {
          val = val.label;
        } else {
          val = JSON.stringify(val);
        }
      } else {
        val = String(val);
      }
      
      // Escape quotes and wrap in quotes
      val = `"${val.replace(/"/g, '""')}"`;
      return val;
    }).join(',');
  });

  const csvString = [headerRow, ...rows].join('\n');
  
  // Create Blob and Download
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  
  // Append date to filename
  const dateStr = dayjs().format('YYYY-MM-DD');
  const safeFilename = filename.endsWith('.csv') ? filename.replace('.csv', '') : filename;
  link.setAttribute('download', `${safeFilename}-${dateStr}.csv`);
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
