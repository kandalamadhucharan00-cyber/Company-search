import fs from 'fs';

const companyPrefixes = ["Infosys", "Tata", "Reliance", "Wipro", "Tech Mahindra", "HCL", "Cognizant", "Mindtree", "Mphasis", "LT", "Bharti", "Adani", "Mahindra", "Birla", "Godrej", "Bajaj", "Vedanta", "JSW", "Hindalco", "Ultratech", "Ambuja", "ACC", "Grasim", "ITC", "Asian Paints", "Berger", "Pidilite", "Supreme", "Astral", "Prince", "Havells", "Polycab", "KEI", "Finolex", "RR Kabel", "Crompton", "Orient", "V-Guard", "Anchor", "Legrand", "Schneider", "Siemens", "ABB", "Honeywell", "Bosch", "Cummins", "Kirloskar", "Thermax", "Bharat Forge", "Ramco", "India Cements", "Dalmia", "JK Cement", "Shree Cement", "Century"];

const companySuffixes = ["Technologies", "Solutions", "Systems", "Services", "Consultancy", "Industries", "Enterprises", "Corporation", "Group", "Ventures", "Holdings", "Manufacturing", "Engineering", "Infrastructure", "Construction", "Developers", "Properties", "Realty", "Logistics", "Transport", "Motors", "Auto", "Steel", "Alloys", "Metals", "Chemicals", "Pharma", "Healthcare", "Hospitals", "Medical", "Textiles", "Apparels", "Fashion", "Retail", "Trading", "Exports", "Imports", "Agro", "Foods", "Beverages", "Dairy", "Packaging", "Paper", "Plastics", "Energy", "Power", "Renewable", "Solar", "Wind", "Capital", "Finance", "Securities", "Investments"];

const companyTypes = ["Private Limited", "Public Limited", "LLP"];
const legalSuffixes = {
  "Private Limited": ["Private Limited", "Pvt Ltd", "Pvt. Ltd.", "Private Ltd"],
  "Public Limited": ["Limited", "Ltd", "Ltd."],
  "LLP": ["LLP"]
};

const states = ["Karnataka", "Maharashtra", "Tamil Nadu", "Delhi", "Gujarat", "Telangana", "Uttar Pradesh", "West Bengal", "Rajasthan", "Haryana", "Punjab", "Kerala", "Madhya Pradesh", "Bihar", "Andhra Pradesh", "Odisha"];

const citiesByState = {
  "Karnataka": ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
  "Delhi": ["New Delhi", "Delhi"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Noida"],
  "West Bengal": ["Kolkata", "Siliguri", "Durgapur"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
  "Haryana": ["Gurugram", "Faridabad", "Panipat"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur"],
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela"]
};

const statuses = ["Active", "Inactive", "Strike Off", "Amalgamated"];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateCIN(state, year, companyType) {
  const typeCodes = {
    "Private Limited": "PTC",
    "Public Limited": "PLC",
    "LLP": "LLP"
  };
  const stateCode = state.substring(0, 2).toUpperCase();
  const randomNum = randomInt(100000, 999999);
  return `U72900${stateCode}${year}${typeCodes[companyType]}${randomNum}`;
}

function generateDate(year) {
  const month = randomInt(1, 12).toString().padStart(2, '0');
  const day = randomInt(1, 28).toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const companies = [];
const usedCINs = new Set();
const usedNames = new Set();

// Add similar companies for testing
const similarCompanies = [
  "Infosys Technologies Limited",
  "Infosys Limited",
  "Tata Consultancy Services Limited",
  "TCS Limited",
  "Reliance Industries Limited",
  "Reliance Retail Limited"
];

let companyId = 1;

similarCompanies.forEach(name => {
  const state = random(states);
  const city = random(citiesByState[state]);
  const companyType = "Private Limited";
  const incYear = randomInt(1995, 2023);
  let cin = generateCIN(state, incYear, companyType);
  
  while (usedCINs.has(cin)) {
    cin = generateCIN(state, incYear, companyType);
  }
  usedCINs.add(cin);
  usedNames.add(name);
  
  companies.push({
    id: companyId++,
    companyName: name,
    cin,
    previousName: Math.random() < 0.3 ? `Former ${name.split(' ')[0]} Corp Limited` : null,
    state,
    city,
    status: random(statuses),
    incorporationDate: generateDate(incYear),
    companyType
  });
});

// Generate remaining companies
while (companyId <= 600) {
  const prefix = random(companyPrefixes);
  const suffix = random(companySuffixes);
  const companyType = random(companyTypes);
  const legalSuffix = random(legalSuffixes[companyType]);
  
  const companyName = `${prefix} ${suffix} ${legalSuffix}`;
  
  if (usedNames.has(companyName)) continue;
  usedNames.add(companyName);
  
  const state = random(states);
  const city = random(citiesByState[state]);
  const incYear = randomInt(1990, 2023);
  let cin = generateCIN(state, incYear, companyType);
  
  while (usedCINs.has(cin)) {
    cin = generateCIN(state, incYear, companyType);
  }
  usedCINs.add(cin);
  
  const previousName = Math.random() < 0.3 ? `${prefix} ${random(companySuffixes)} ${legalSuffix}` : null;
  
  companies.push({
    id: companyId++,
    companyName,
    cin,
    previousName,
    state,
    city,
    status: random(statuses),
    incorporationDate: generateDate(incYear),
    companyType
  });
}

fs.writeFileSync('public/companies.json', JSON.stringify(companies, null, 2));
console.log(`Generated ${companies.length} companies`);
