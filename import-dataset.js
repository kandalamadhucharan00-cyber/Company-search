// This script converts the provided CSV dataset to JSON format
const fs = require('fs');

// City mapping based on state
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

function extractCompanyType(cin) {
  if (!cin) return 'Private Limited';
  if (cin.includes('PTC')) return 'Private Limited';
  if (cin.includes('PLC')) return 'Public Limited';
  if (cin.includes('LLP')) return 'LLP';
  return 'Private Limited';
}

// Read the CSV content (we'll paste it in)
const csvLines = `company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000`.split('\n');

const companies = [];
let id = 1;

// Skip header
for (let i = 1; i < csvLines.length; i++) {
  const line = csvLines[i].trim();
  if (!line) continue;
  
  const parts = line.split(',');
  if (parts.length < 6) continue;
  
  const cin = parts[0];
  const name = parts[1];
  const oldName = parts[2] || null;
  const state = parts[3];
  const incorporated = parts[4];
  const status = parts[5];
  
  companies.push({
    id: id++,
    companyName: name,
    cin: cin,
    previousName: oldName || null,
    state: state,
    city: cityMap[state] || state,
    status: status,
    incorporationDate: incorporated,
    companyType: extractCompanyType(cin)
  });
}

// Write to JSON
fs.writeFileSync('public/companies.json', JSON.stringify(companies, null, 2));

console.log(`✅ Converted ${companies.length} companies`);
console.log('Sample:', JSON.stringify(companies[0], null, 2));
