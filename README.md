# FileSure - Company Intelligence Platform

> **A professional company search platform for Indian company records with intelligent search, fuzzy matching, and advanced filtering capabilities.**

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Tests Passing](https://img.shields.io/badge/Tests-35%2F35%20Passing-success.svg)]()

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Search Architecture](#search-architecture)
- [Dataset](#dataset)
- [Testing](#testing)
- [CSV Export](#csv-export)
- [Deployment](#deployment)
- [Project Structure](#project-structure)

---

## 🎯 Overview

FileSure is a modern web application built for searching and exploring company information across India. The platform demonstrates advanced search algorithms, responsive UI/UX design, and professional SaaS interface patterns suitable for Chartered Accountants, lawyers, company secretaries, and business owners.

### Key Capabilities

- **Intelligent Search** with typo tolerance and fuzzy matching
- **Previous Name Matching** to find companies by their former names
- **CIN Search** with exact pattern matching
- **Advanced Filtering** by state and company status
- **CSV Export** for all companies or filtered results
- **Responsive Design** optimized for desktop, tablet, and mobile
- **Professional UI** with modern SaaS aesthetics

---

## ✨ Features

### Search Engine

✅ **Exact CIN Matching**
- Highest priority search
- Pattern: `U72900KA2020PTC123456`
- Case-insensitive with automatic normalization

✅ **Company Name Search**
- Current registered names
- Previous company names (171 records with previous names)
- Partial name matching
- Case-insensitive

✅ **Fuzzy Search with Typo Tolerance**
- Handles misspellings: "Infosy" → "Infosys"
- Powered by Fuse.js with optimized thresholds
- Smart text normalization

✅ **Intelligent Ranking**
- Exact CIN matches first
- Exact name matches second
- Fuzzy matches third
- Weighted by relevance

### Filtering System

✅ **State Filter**
- 16 Indian states
- Dynamically generated from dataset
- Combines with search

✅ **Status Filter**
- Active, Inactive, Strike Off, Amalgamated
- Dynamically generated from dataset
- Combines with search and state filter

### Data Export

✅ **CSV Export**
- Export all 600 companies
- Export filtered/search results
- UTF-8 encoding with BOM for Excel compatibility
- Proper escaping of special characters
- Meaningful column headers

### User Experience

✅ **Empty States**
- Welcome state with search guidance
- No results state with helpful suggestions
- Error state with retry action

✅ **Professional UI**
- Clean, modern SaaS design
- Premium typography (Inter font)
- Responsive layouts
- Loading states
- Status badges with color coding

---

## 🛠 Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3 | Frontend framework |
| **Vite** | 6.0 | Build tool and dev server |
| **Tailwind CSS** | 3.4 | Utility-first CSS framework |
| **Fuse.js** | 7.0 | Fuzzy search engine |
| **Lucide React** | 0.344 | Icon library |
| **PapaParse** | 5.4 | CSV parsing and generation |
| **Vitest** | 1.6 | Unit testing framework |

### Why These Technologies?

- **React**: Industry-standard, component-based architecture
- **Vite**: Lightning-fast dev server and optimized builds
- **Tailwind CSS**: Rapid UI development with consistent design
- **Fuse.js**: Powerful fuzzy search with configurable algorithms
- **PapaParse**: Reliable CSV handling with Excel compatibility

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Clone or navigate to the project
cd filesure-company-search

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Server will start on http://localhost:5173
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run tests once
npm run test:run

# Run tests in watch mode
npm test
```

---

## 🔍 Search Architecture

### Search Flow

```
User Query
    ↓
1. Empty Check → Return all (with filters)
    ↓
2. CIN Pattern Check → Exact CIN match
    ↓
3. Text Normalization → Lowercase, punctuation, suffixes
    ↓
4. Exact Name Match → Current or previous name
    ↓
5. Fuzzy Search (Fuse.js) → Typo-tolerant matching
    ↓
6. Apply Filters → State and status
    ↓
Results
```

### Text Normalization

The search engine applies intelligent normalization:

```javascript
// Company suffix variations
"Private Limited" → "pvt ltd"
"Pvt. Ltd." → "pvt ltd"
"Limited" → "ltd"
"Ltd." → "ltd"

// Text processing
- Lowercase conversion
- Whitespace normalization
- Punctuation removal
- Hyphen normalization
```

### Search Weights (Fuse.js)

| Field | Weight | Rationale |
|-------|--------|-----------|
| CIN | 40% | Most unique identifier |
| Company Name | 35% | Primary identifier |
| Previous Name | 20% | Historical relevance |
| State | 3% | Contextual |
| City | 2% | Contextual |

### Configuration

**Fuse.js Threshold**: `0.3`
- 0.0 = Perfect match only
- 1.0 = Match anything
- 0.3 = Balanced precision/recall

**Result Filter**: Score < 0.6 (only good matches returned)

---

## 📊 Dataset

### Overview

- **Total Records**: 600 unique synthetic Indian companies
- **Previous Names**: 171 companies (28.5%)
- **States**: 16 Indian states
- **Company Statuses**: Active, Inactive, Strike Off, Amalgamated
- **Company Types**: Private Limited, Public Limited, LLP

### Data Structure

```json
{
  "id": 1,
  "companyName": "Infosys Technologies Limited",
  "cin": "U72900TA2012PTC841920",
  "previousName": "Infosys Software Limited",
  "state": "Tamil Nadu",
  "city": "Coimbatore",
  "status": "Active",
  "incorporationDate": "2012-12-15",
  "companyType": "Private Limited"
}
```

### Field Descriptions

| Field | Type | Description |
|-------|------|-------------|
| `id` | Number | Unique identifier |
| `companyName` | String | Current registered company name |
| `cin` | String | Company Identification Number |
| `previousName` | String | Former company name (if applicable) |
| `state` | String | State of registration |
| `city` | String | City of registration |
| `status` | String | Current company status |
| `incorporationDate` | String | Date of incorporation (ISO format) |
| `companyType` | String | Legal company type |

### CIN Format

```
U72900KA2020PTC123456
│ │    ││    │  │
│ │    ││    │  └─ Sequence (6 digits)
│ │    ││    └──── Type Code (3 letters: PTC/PLC/LLP)
│ │    │└───────── Year (4 digits)
│ │    └────────── State Code (2 letters)
│ └─────────────── Activity Code (5 digits)
└───────────────── Category (U=Unlisted, L=Listed)
```

### Important Note

This dataset contains **synthetic demonstration data** created specifically for this application. It is **NOT** official MCA (Ministry of Corporate Affairs) data. The records are designed to demonstrate search functionality, filtering, and UI capabilities.

---

## 🧪 Testing

### Test Suite

The application includes **35 comprehensive tests** covering:

#### Text Normalization (4 tests)
- Lowercase conversion
- Company suffix normalization
- Extra space handling
- Punctuation normalization

#### CIN Validation (3 tests)
- Valid CIN pattern identification
- Invalid pattern rejection
- CIN normalization

#### Search Functionality (12 tests)
- Exact name matching
- Partial name matching
- Fuzzy matching (typos)
- Previous name search
- Exact CIN search
- Case handling
- Space handling
- Empty query handling
- Long query handling
- No results handling

#### Filter Functionality (6 tests)
- State filtering
- Status filtering
- Combined filters
- Search + filter combinations

#### Utility Functions (3 tests)
- Unique state extraction
- Unique status extraction
- Statistics calculation

#### Edge Cases (3 tests)
- Empty dataset
- Null/undefined queries
- Special characters

### Running Tests

```bash
# Run all tests
npm run test:run

# Output example:
✓ src/utils/searchEngine.test.js (32)
✓ src/utils/csvExport.test.js (3)

Test Files: 2 passed (2)
Tests: 35 passed (35)
```

### Test Results

✅ **35/35 tests passing** (100% pass rate)

---

## 📥 CSV Export

### Features

- **Export All Companies**: Download complete dataset (600 records)
- **Export Filtered Results**: Download only current search/filter results
- **Excel Compatible**: UTF-8 BOM encoding for proper display
- **Special Character Handling**: Proper escaping of commas, quotes, etc.
- **Meaningful Headers**: Clear column names for easy understanding

### Exported Fields

```csv
Company Name,CIN,Previous Name,Status,Company Type,State,City,Incorporation Date
```

### Implementation

The CSV export uses **PapaParse** library for reliable CSV generation:

```javascript
// Features
- UTF-8 encoding with BOM
- Automatic quote escaping
- Comma handling in fields
- Empty field handling
- Date formatting
```

### Usage

1. **Without Filters**: Click "Export CSV" button to download all companies
2. **With Filters**: Click dropdown to choose:
   - Export All Companies (600 records)
   - Export Filtered Results (current view)

### Filename Format

```
filesure_all_companies_2024-12-23.csv
filesure_filtered_companies_2024-12-23.csv
```

---

## 🚀 Deployment

### Vercel Deployment (Recommended)

#### Prerequisites
- GitHub account
- Vercel account (free tier available)

#### Steps

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: FileSure Company Search"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project:
     - Framework Preset: **Vite**
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`
   - Click "Deploy"

3. **Verify Deployment**
   - Vercel will provide a public URL
   - Test all features:
     - Search functionality
     - Filters
     - CSV export
     - Responsive design

#### Environment Configuration

No environment variables required for this application.

#### Custom Domain (Optional)

1. Go to Vercel project settings
2. Add custom domain
3. Configure DNS records as instructed

---

## 📁 Project Structure

```
filesure-company-search/
│
├── public/
│   └── companies.json          # 600 synthetic company records
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── SearchSection.jsx   # Hero search section
│   │   ├── SearchBar.jsx       # Search input component
│   │   ├── FilterSection.jsx   # State/status filters
│   │   ├── ExportButton.jsx    # CSV export dropdown
│   │   ├── CompanyCard.jsx     # Individual company card
│   │   ├── CompanyList.jsx     # Company results grid
│   │   ├── EmptyState.jsx      # Various empty states
│   │   ├── Statistics.jsx      # Stats dashboard
│   │   └── Footer.jsx          # Footer component
│   │
│   ├── hooks/
│   │   └── useCompanySearch.js # Custom search hook
│   │
│   ├── utils/
│   │   ├── normalizeSearch.js  # Text normalization
│   │   ├── searchEngine.js     # Fuse.js search logic
│   │   ├── csvExport.js        # CSV generation
│   │   ├── searchEngine.test.js # Search tests (32)
│   │   └── csvExport.test.js   # Export tests (3)
│   │
│   ├── App.jsx                 # Main application
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
│
├── dist/                       # Production build output
├── node_modules/               # Dependencies
│
├── package.json                # Project configuration
├── vite.config.js              # Vite configuration
├── vitest.config.js            # Test configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
│
├── README.md                   # This file
├── QUICK-START.md              # Quick start guide
├── PART1-COMPLETION-REPORT.md  # Part 1 implementation details
└── PART2-COMPLETION-REPORT.md  # Part 2 implementation details
```

---

## 🎨 Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | #0ea5e9 | Buttons, links, accents |
| Gray 900 | #111827 | Headings, primary text |
| Gray 600 | #4b5563 | Secondary text |
| Gray 50 | #f9fafb | Background |
| White | #ffffff | Cards, inputs |

### Typography

- **Font Family**: Inter (Google Fonts)
- **Headings**: 600-700 weight
- **Body**: 400-500 weight
- **Small**: 300-400 weight

### Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| Mobile | 320px - 767px | Single column |
| Tablet | 768px - 1023px | Two columns |
| Desktop | 1024px+ | Three columns |

---

## 🔐 Security & Privacy

- ✅ No authentication required (public demo)
- ✅ No personal data collection
- ✅ No tracking or analytics
- ✅ Client-side only (no backend)
- ✅ No API keys or secrets
- ✅ Synthetic dataset (no real company data)

---

## 🐛 Known Limitations

1. **Dataset Size**: Limited to ~600 records (scalable architecture)
2. **Client-Side Only**: No backend integration or database
3. **No Persistence**: No data storage or user preferences
4. **Synthetic Data**: Not official MCA records

---

## 📈 Performance

- **Bundle Size**: ~218 KB (gzipped: ~70 KB)
- **First Load**: < 2 seconds
- **Search Response**: < 100ms for 600 records
- **Build Time**: ~4 seconds

---

## 🤝 Contributing

This is a demonstration project created for evaluation purposes. The codebase showcases:

- ✅ Clean, maintainable code
- ✅ Professional UI/UX design
- ✅ Intelligent search algorithms
- ✅ Comprehensive testing
- ✅ Modern React patterns

---

## 📄 License

This is a demonstration project created for educational and evaluation purposes.

---

## 📞 Support

For questions or issues related to this implementation:
- Review the code comments and documentation
- Check the test suite for expected behavior
- Refer to the Part 1 and Part 2 completion reports

---

## 🎉 Acknowledgments

Built with modern web technologies:
- React Team for the excellent framework
- Vite Team for the blazing-fast build tool
- Tailwind Labs for the utility-first CSS framework
- Kiro Fuse for the powerful fuzzy search library

---

**Built with ❤️ for FileSure**

*Last Updated: December 23, 2026*
