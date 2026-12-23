import csv
import json

# City mapping
city_map = {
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
}

def extract_company_type(cin):
    if not cin:
        return 'Private Limited'
    if 'PTC' in cin:
        return 'Private Limited'
    if 'PLC' in cin:
        return 'Public Limited'
    if 'LLP' in cin:
        return 'LLP'
    return 'Private Limited'

# Read CSV from the document provided
csv_content = """company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000"""

companies = []
lines = csv_content.strip().split('\n')
reader = csv.DictReader(lines)

company_id = 1
for row in reader:
    company = {
        'id': company_id,
        'companyName': row['name'],
        'cin': row['company_number'],
        'previousName': row['old_name'] if row['old_name'] else None,
        'state': row['state'],
        'city': city_map.get(row['state'], row['state']),
        'status': row['status'],
        'incorporationDate': row['incorporated'],
        'companyType': extract_company_type(row['company_number'])
    }
    companies.append(company)
    company_id += 1

# Write JSON
with open('public/companies.json', 'w') as f:
    json.dump(companies, f, indent=2)

print(f"Converted {len(companies)} companies")
print("First company:", json.dumps(companies[0], indent=2))
