# FileSure - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd filesure-company-search
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to `http://localhost:5173` (or the URL shown in terminal)

---

## 🧪 Test the Search

Try these searches to see the intelligence:

### Exact Matches
- `Infosys` → Finds "Infosys Limited" and "Infosys Technologies Limited"
- `Tata` → Finds all Tata companies
- `Reliance` → Finds Reliance companies

### Fuzzy Matching (Misspellings)
- `Infosy` → Still finds Infosys
- `Relaince` → Still finds Reliance
- `Tata Technlogies` → Finds Tata Technologies

### Previous Name Search
- Search for any previous company name in the dataset
- 171 companies have previous names

### CIN Search
- Use any CIN from the dataset
- Example: `U72900TA2012PTC841920`

### Filter Testing
- Select a state → Results filter by state
- Select a status → Results filter by status
- Combine with search for powerful queries

---

## 📊 Dataset Info

- **Total Companies:** 600
- **Companies with Previous Names:** 171 (28.5%)
- **States:** 16
- **Statuses:** Active, Inactive, Strike Off, Amalgamated
- **Company Types:** Private Limited, Public Limited, LLP

---

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## 📁 Key Files

- **Dataset:** `public/companies.json`
- **Main App:** `src/App.jsx`
- **Search Logic:** `src/utils/searchEngine.js`
- **Search Hook:** `src/hooks/useCompanySearch.js`

---

## 🎨 Tech Stack

- React 18.3
- Vite 6.0
- Tailwind CSS 3.4
- Fuse.js 7.0
- Lucide React

---

## ✅ What's Working

✅ Intelligent search with fuzzy matching  
✅ State and status filtering  
✅ Responsive design  
✅ Professional UI  
✅ 600 unique companies  
✅ Dynamic statistics  
✅ Empty states  
✅ Loading states  

---

## 📋 Coming in Part 2

⏳ CSV export  
⏳ Final testing  
⏳ Deployment to Vercel  
⏳ Additional polish  

---

## 🆘 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Dependencies not installing?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build failing?**
```bash
# Check for errors
npm run build
```

---

**Ready to explore! 🚀**
