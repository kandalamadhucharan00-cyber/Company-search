import Papa from 'papaparse';

/**
 * Export companies to CSV format
 */
export function exportToCSV(companies, filename = 'filesure_companies.csv') {
  if (!companies || companies.length === 0) {
    console.warn('No companies to export');
    return;
  }

  // Define the fields to export with meaningful headers
  const fields = [
    { label: 'Company Name', value: 'companyName' },
    { label: 'CIN', value: 'cin' },
    { label: 'Previous Name', value: 'previousName' },
    { label: 'Status', value: 'status' },
    { label: 'Company Type', value: 'companyType' },
    { label: 'State', value: 'state' },
    { label: 'City', value: 'city' },
    { label: 'Incorporation Date', value: 'incorporationDate' }
  ];

  // Transform data for export
  const dataToExport = companies.map(company => ({
    'Company Name': company.companyName || '',
    'CIN': company.cin || '',
    'Previous Name': company.previousName || '',
    'Status': company.status || '',
    'Company Type': company.companyType || '',
    'State': company.state || '',
    'City': company.city || '',
    'Incorporation Date': company.incorporationDate || ''
  }));

  // Convert to CSV using PapaParse
  const csv = Papa.unparse(dataToExport, {
    quotes: true, // Quote all fields to handle commas and special characters
    quoteChar: '"',
    escapeChar: '"',
    delimiter: ',',
    header: true,
    newline: '\r\n',
  });

  // Create a blob with UTF-8 BOM for Excel compatibility
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8;' });

  // Create download link and trigger download
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

/**
 * Get formatted filename with timestamp
 */
export function getExportFilename(prefix = 'filesure_companies') {
  const timestamp = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  return `${prefix}_${timestamp}.csv`;
}
