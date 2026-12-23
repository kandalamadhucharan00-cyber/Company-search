import csv
import json
import sys

city_map = {
    "Uttar Pradesh": "Lucknow",
    "Rajasthan": "Jaipur",
    "Tamil Nadu": "Chennai",
    "West Bengal": "Kolkata",
    "Karnataka": "Bengaluru",
    "Telangana": "Hyderabad",
    "Maharashtra": "Mumbai",
    "Kerala": "Thiruvananthapuram",
    "Gujarat": "Ahmedabad",
    "Delhi": "New Delhi"
}

def extract_company_type(cin):
    if not cin:
        return "Private Limited"
    if "PTC" in cin:
        return "Private Limited"
    if "PLC" in cin:
        return "Public Limited"
    if "LLP" in cin:
        return "LLP"
    return "Private Limited"

# Read CSV file
companies = []
try:
    with open("companies.csv", "r", encoding="utf-8") as csvfile:
        reader = csv.DictReader(csvfile)
        
        for idx, row in enumerate(reader, 1):
            company = {
                "id": idx,
                "companyName": row["name"].strip(),
                "cin": row["company_number"].strip(),
                "previousName": row["old_name"].strip() if row["old_name"].strip() else None,
                "state": row["state"].strip(),
                "city": city_map.get(row["state"].strip(), row["state"].strip()),
                "status": row["status"].strip(),
                "incorporationDate": row["incorporated"].strip(),
                "companyType": extract_company_type(row["company_number"])
            }
            companies.append(company)
    
    # Write to JSON
    with open("public/companies.json", "w", encoding="utf-8") as jsonfile:
        json.dump(companies, jsonfile, indent=2, ensure_ascii=False)
    
    print(f"✅ Successfully converted {len(companies)} companies to JSON")
    print(f"\nFirst 3 companies:")
    for i in range(min(3, len(companies))):
        print(f"\n{i+1}. {companies[i]['companyName']}")
        print(f"   CIN: {companies[i]['cin']}")
        print(f"   Status: {companies[i]['status']}")
        print(f"   State: {companies[i]['state']}")
        
except FileNotFoundError:
    print("❌ Error: companies.csv file not found")
    print("Please create companies.csv with the dataset")
    sys.exit(1)
except Exception as e:
    print(f"❌ Error: {str(e)}")
    sys.exit(1)
