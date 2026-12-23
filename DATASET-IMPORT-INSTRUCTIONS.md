# Dataset Import Instructions

## Quick Import Method

The project is ready to use the provided CSV dataset. Follow these steps:

### Method 1: Using the Conversion Script (Recommended)

1. **Save the CSV file**:
   - Copy the entire CSV content from the `companies.csv` document
   - Save it as `companies.csv` in the project root directory

2. **Run the conversion script**:
   ```bash
   cd filesure-company-search
   python convert_full_dataset.py
   ```

3. **Verify the conversion**:
   ```bash
   node -e "const data = require('./public/companies.json'); console.log(`Loaded ${data.length} companies`);"
   ```

### Method 2: Direct JSON Creation

If you prefer, you can directly create the JSON file in the correct format.

**Expected JSON Structure**:
```json
[
  {
    "id": 1,
    "companyName": "Chandika Textiles Private Limited",
    "cin": "U63241UP2023PTC100000",
    "previousName": null,
    "state": "Uttar Pradesh",
    "city": "Lucknow",
    "status": "Strike Off",
    "incorporationDate": "2023-07-22",
    "companyType": "Private Limited"
  }
]
```

### Field Mapping

| CSV Field | JSON Field | Notes |
|-----------|------------|-------|
| `company_number` | `cin` | Company Identification Number |
| `name` | `companyName` | Current company name |
| `old_name` | `previousName` | Previous name (null if empty) |
| `state` | `state` | State of registration |
| (derived) | `city` | Capital city of the state |
| `status` | `status` | Company status |
| `incorporated` | `incorporationDate` | Date of incorporation |
| (derived from CIN) | `companyType` | Private Limited / Public Limited / LLP |

### City Mapping

The script automatically maps states to their capital cities:

- Uttar Pradesh → Lucknow
- Rajasthan → Jaipur
- Tamil Nadu → Chennai
- West Bengal → Kolkata
- Karnataka → Bengaluru
- Telangana → Hyderabad
- Maharashtra → Mumbai
- Kerala → Thiruvananthapuram
- Gujarat → Ahmedabad
- Delhi → New Delhi

### Company Type Detection

Based on CIN pattern:
- Contains "PTC" → Private Limited
- Contains "PLC" → Public Limited  
- Contains "LLP" → LLP

## Verification

After conversion, verify the data:

```bash
# Check total companies
node -e "console.log(require('./public/companies.json').length)"

# Check sample company
node -e "console.log(JSON.stringify(require('./public/companies.json')[0], null, 2))"

# Check companies with previous names
node -e "const data = require('./public/companies.json'); console.log(data.filter(c => c.previousName).length)"
```

## Running the Application

Once the dataset is imported:

```bash
npm run dev
```

The application will load all companies and enable full search functionality.

## Troubleshooting

**Issue**: "companies.csv not found"
- **Solution**: Ensure the CSV file is in the project root (same level as package.json)

**Issue**: "Invalid JSON" error
- **Solution**: Re-run the conversion script, it will overwrite the JSON file

**Issue**: Search not finding companies
- **Solution**: Check that companies.json has valid data and restart the dev server
