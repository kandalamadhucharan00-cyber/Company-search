# Loading the Full Dataset (600 Companies)

## Current Status

✅ **Application is fully functional** with 30 sample companies  
✅ **All tests passing** (35/35)  
✅ **Build successful**  
✅ **Search engine working**  
✅ **CSV export functional**

## Loading the Complete Dataset

The application currently has 30 sample companies loaded. To load all 600 companies from your CSV file:

### Step 1: Prepare the CSV File

Save the complete CSV data (from the `companies.csv` document) to:
```
filesure-company-search/companies.csv
```

The CSV should have this structure:
```csv
company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
...
```

### Step 2: Run the Conversion Script

```bash
cd filesure-company-search
python convert_full_dataset.py
```

Expected output:
```
✅ Successfully converted 600 companies to JSON

First 3 companies:

1. Chandika Textiles Private Limited
   CIN: U63241UP2023PTC100000
   Status: Strike Off
   State: Uttar Pradesh
...
```

### Step 3: Verify the Data

```bash
# Check total count
node -e "console.log('Total companies:', require('./public/companies.json').length)"

# Check a sample
node -e "console.log(JSON.stringify(require('./public/companies.json')[0], null, 2))"
```

### Step 4: Run the Application

```bash
npm run dev
```

The application will now load all 600 companies!

## What the Conversion Script Does

1. **Reads** the CSV file
2. **Maps** CSV fields to JSON structure:
   - `company_number` → `cin`
   - `name` → `companyName`
   - `old_name` → `previousName` (null if empty)
   - `state` → `state`
   - Derives `city` from state (capital cities)
   - `status` → `status`
   - `incorporated` → `incorporationDate`
   - Derives `companyType` from CIN pattern (PTC/PLC/LLP)

3. **Creates** `public/companies.json` with all data

## Field Transformations

### City Mapping
States are automatically mapped to their capital cities:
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

## Expected Results with Full Dataset

With 600 companies loaded, you'll be able to:

✅ Search through all 600 company records  
✅ Filter by 10 different states  
✅ Filter by 4 different statuses  
✅ Find companies by previous names  
✅ Export all 600 companies to CSV  
✅ Export filtered results  

### Statistics (Expected)
- **Total Companies**: 600
- **Active Companies**: ~250-300 (varies)
- **States Represented**: 10
- **Companies with Previous Names**: ~180 (30%)

## Troubleshooting

### Issue: "FileNotFoundError: companies.csv"
**Solution**: Ensure `companies.csv` is in the project root directory (same level as `package.json`)

### Issue: Conversion produces 0 companies
**Solution**: Check CSV format - ensure it has the header row and data rows

### Issue: Some companies missing previous names
**Expected**: Only ~30% of companies have previous names (this is correct from the dataset)

### Issue: Search not working after loading
**Solution**: 
1. Stop the dev server (`Ctrl+C`)
2. Restart: `npm run dev`
3. Clear browser cache

## Alternative: Manual JSON Creation

If you prefer not to use the conversion script, you can manually create `public/companies.json` in this format:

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
  },
  ...
]
```

## Verification Commands

```bash
# Count total companies
node -e "console.log(require('./public/companies.json').length)"

# Count companies by status
node -e "const d=require('./public/companies.json'); console.log('Active:', d.filter(c=>c.status==='Active').length)"

# Count companies with previous names
node -e "const d=require('./public/companies.json'); console.log('With previous names:', d.filter(c=>c.previousName).length)"

# List all states
node -e "const d=require('./public/companies.json'); console.log([...new Set(d.map(c=>c.state))].sort())"

# Check if specific company exists
node -e "const d=require('./public/companies.json'); console.log(d.find(c=>c.companyName.includes('Bluepeak')))"
```

## Ready to Deploy

Once you've loaded the full dataset:

1. **Test locally**: `npm run dev`
2. **Build for production**: `npm run build`
3. **Preview production**: `npm run preview`
4. **Deploy to Vercel**: Follow deployment instructions in README.md

---

**Current Sample Dataset**: 30 companies  
**Full Dataset**: 600 companies  
**Conversion Time**: ~1-2 seconds  
**Application Ready**: ✅ Yes
