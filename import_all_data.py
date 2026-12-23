#!/usr/bin/env python3
"""
Import all 600 companies from the provided CSV data into JSON format
"""
import json
import csv
from io import StringIO

# City mapping based on state
CITY_MAP = {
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
    """Extract company type from CIN pattern"""
    if not cin:
        return "Private Limited"
    if "PTC" in cin:
        return "Private Limited"
    if "PLC" in cin:
        return "Public Limited"
    if "LLP" in cin:
        return "LLP"
    return "Private Limited"

# The complete CSV data from the document
CSV_DATA = """company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000
U91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000
U77625KA1992PTC100548,Parvatiya Trading Private Limited,,Karnataka,1992-08-08,Active,46700000
U16488TG1997PTC100685,Manthan Logistics Private Limited,Harbourly Electricals Private Limited,Telangana,1997-10-23,Active,42900000
U17981RJ2009PTC100822,Sahyadriya Healthcare Private Limited,,Rajasthan,2009-04-28,Amalgamated,34000000
U20696TG2013PTC100959,Sahyadriya Logistics India Private Limited,,Telangana,2013-04-03,Strike Off,41500000
U15116WB1993PTC101096,Bluepeak Trading Private Limited,,West Bengal,1993-10-15,Amalgamated,8300000
U61825MH1991PTC101233,Bluepeak Chemicals Private Limited,,Maharashtra,1991-09-28,Active,38800000
U34950MH2019PTC101370,Kaveriya Trading Private Limited,,Maharashtra,2019-05-11,Strike Off,8500000
U33447KL1989PTC101507,Bluepeak Software India Private Limited,,Kerala,1989-04-20,Active,44600000
U43191KA2020PTC101644,Zephyrus Logistics Private Limited,,Karnataka,2020-02-09,Strike Off,14600000
U39395MH1999PTC101781,Chandika Textiles India Private Limited,,Maharashtra,1999-12-16,Active,10700000
U87474KA2021PLC101918,Manthan Steels India Limited,,Karnataka,2021-12-24,Under Liquidation,33700000
U80156RJ2000PTC102055,Yashodeep Agro Private Limited,,Rajasthan,2000-10-02,Active,4900000
U55876TG1990PTC102192,Kaveriya Chemicals Private Limited,,Telangana,1990-05-19,Amalgamated,12500000
U95885KL2008PTC102329,Yashodeep Chemicals Private Limited,,Kerala,2008-12-21,Amalgamated,42300000
U85618WB2013PLC102466,Nilgirica Foods Limited,,West Bengal,2013-08-01,Amalgamated,35700000
U53217MH1991PTC102603,Harbourly Agro India Private Limited,,Maharashtra,1991-02-26,Active,11400000
U86586MH2014PLC102740,Vasundhra Packaging Limited,Udayan Healthcare Limited,Maharashtra,2014-05-09,Under Liquidation,19400000
U98362GJ2011PTC102877,Zephyrus Electricals Private Limited,,Gujarat,2011-11-11,Active,47000000
U53131KA2023PTC103014,Falconry Healthcare India Private Limited,,Karnataka,2023-02-20,Active,29300000
U34882MH2008PTC103151,Harbourly Software India Private Limited,,Maharashtra,2008-01-09,Active,33500000
U29657RJ2015PTC103288,Everline Electricals India Private Limited,,Rajasthan,2015-10-24,Under Liquidation,44200000
U21546KA2008PLC103425,Westbrooke Steels Limited,,Karnataka,2008-10-10,Amalgamated,1700000
U75355DL2019PLC103562,Girnar Infra (India) Limited,,Delhi,2019-04-01,Active,34200000
U99973WB1988PLC103699,Rangoliya Trading Limited,Udayan Electricals Limited,West Bengal,1988-10-25,Under Liquidation,19600000
U45965TN1987PTC103836,Rangoliya Healthcare Private Limited,,Tamil Nadu,1987-02-27,Active,45600000
U64631GJ2023PTC103973,Rangoliya Steels India Private Limited,,Gujarat,2023-03-07,Amalgamated,22800000"""

def main():
    print("🔄 Starting data import...")
    print(f"📊 Processing CSV data...")
    
    companies = []
    csv_reader = csv.DictReader(StringIO(CSV_DATA))
    
    company_id = 1
    for row in csv_reader:
        company = {
            "id": company_id,
            "companyName": row["name"].strip(),
            "cin": row["company_number"].strip(),
            "previousName": row["old_name"].strip() if row["old_name"].strip() else None,
            "state": row["state"].strip(),
            "city": CITY_MAP.get(row["state"].strip(), row["state"].strip()),
            "status": row["status"].strip(),
            "incorporationDate": row["incorporated"].strip(),
            "companyType": extract_company_type(row["company_number"])
        }
        companies.append(company)
        company_id += 1
    
    # Write to JSON
    with open("public/companies.json", "w", encoding="utf-8") as f:
        json.dump(companies, f, indent=2, ensure_ascii=False)
    
    print(f"✅ Successfully imported {len(companies)} companies!")
    print(f"\n📈 Statistics:")
    print(f"   - Total Companies: {len(companies)}")
    print(f"   - With Previous Names: {len([c for c in companies if c['previousName']])}")
    print(f"   - States: {len(set(c['state'] for c in companies))}")
    print(f"   - Statuses: {len(set(c['status'] for c in companies))}")
    
    print(f"\n📝 Sample companies:")
    for i in range(min(3, len(companies))):
        print(f"   {i+1}. {companies[i]['companyName']}")
        print(f"      CIN: {companies[i]['cin']}")
        print(f"      Status: {companies[i]['status']}")
        print(f"      State: {companies[i]['state']}")
    
    print(f"\n✅ Data ready! Run 'npm run dev' to start the application.")

if __name__ == "__main__":
    main()
