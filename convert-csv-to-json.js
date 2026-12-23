import fs from 'fs';
import Papa from 'papaparse';

// Read the CSV file
const csvData = fs.readFileSync('companies.csv', 'utf8');

// Parse CSV
const parsed = Papa.parse(csvData, {
  header: true,
  skipEmptyLines: true
});

// Convert to our JSON format
const companies = parsed.data.map((row, index) => ({
  id: index + 1,
  companyName: row.name || '',
  cin: row.company_number || '',
  previousName: row.old_name || null,
  state: row.state || '',
  city: extractCity(row.state), // We'll derive city from state
  status: normalizeStatus(row.status),
  incorporationDate: row.incorporated || '',
  companyType: extractCompanyType(row.company_number)
}));

// Helper functions
function extractCity(state) {
  const cityMap = {
    'Uttar Pradesh': 'Lucknow',
    'Rajasthan': 'Jaipur',
    'Tamil Nadu': 'Chennai',
    'West Bengal': 'Kolkata',
    'Karnataka': 'Bengaluru',
    'Telangana': 'Hyderabad',
    'Maharashtra': 'Mumbai',
    'Kerala': 'Thiruvananthapuram',
    'Gujarat': 'Ahmedabad',
    'Delhi': 'New Delhi'
  };
  return cityMap[state] || state;
}

function normalizeStatus(status) {
  const statusMap = {
    'Strike Off': 'Strike Off',
    'Active': 'Active',
    'Amalgamated': 'Amalgamated',
    'Under Liquidation': 'Under Liquidation'
  };
  return statusMap[status] || status;
}

function extractCompanyType(cin) {
  if (!cin) return 'Private Limited';
  
  if (cin.includes('PTC')) return 'Private Limited';
  if (cin.includes('PLC')) return 'Public Limited';
  if (cin.includes('LLP')) return 'LLP';
  
  return 'Private Limited';
}

// Write to JSON file
fs.writeFileSync('public/companies.json', JSON.stringify(companies, null, 2));

console.log(`✅ Converted ${companies.length} companies to JSON format`);
console.log(`📊 Sample company:`);
console.log(JSON.stringify(companies[0], null, 2));
