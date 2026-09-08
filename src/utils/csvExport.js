export function exportToCSV(products, filename = 'products.csv') {
  if (!products || !products.length) return;

  const headers = ['ID', 'Name', 'Category', 'Price', 'Stock', 'Status', 'Description'];
  
  const csvContent = [
    headers.join(','),
    ...products.map(p => {
      return [
        p.id,
        `"${p.name.replace(/"/g, '""')}"`,
        `"${p.category}"`,
        p.price,
        p.stock,
        `"${p.status}"`,
        `"${p.description.replace(/"/g, '""')}"`
      ].join(',');
    })
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (navigator.msSaveBlob) {
    // IE 10+
    navigator.msSaveBlob(blob, filename);
  } else {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
