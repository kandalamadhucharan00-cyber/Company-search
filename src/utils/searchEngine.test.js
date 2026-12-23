import { describe, it, expect } from 'vitest';
import { 
  searchCompanies, 
  getUniqueStates, 
  getUniqueStatuses, 
  calculateStatistics 
} from './searchEngine';
import { normalizeText, normalizeCIN, isCINQuery } from './normalizeSearch';

// Mock dataset for testing
const mockCompanies = [
  {
    id: 1,
    companyName: "Infosys Technologies Limited",
    cin: "U72900KA2020PTC123456",
    previousName: "Infosys Software Limited",
    state: "Karnataka",
    city: "Bengaluru",
    status: "Active",
    incorporationDate: "2020-01-15",
    companyType: "Private Limited"
  },
  {
    id: 2,
    companyName: "Tata Consultancy Services Limited",
    cin: "U72900MH2015PTC789012",
    previousName: null,
    state: "Maharashtra",
    city: "Mumbai",
    status: "Active",
    incorporationDate: "2015-03-20",
    companyType: "Private Limited"
  },
  {
    id: 3,
    companyName: "Reliance Industries Limited",
    cin: "U72900GJ2010PLC345678",
    previousName: "Reliance Retail Limited",
    state: "Gujarat",
    city: "Ahmedabad",
    status: "Inactive",
    incorporationDate: "2010-07-10",
    companyType: "Public Limited"
  },
  {
    id: 4,
    companyName: "Wipro Technologies Private Limited",
    cin: "U72900KA2018PTC456789",
    previousName: null,
    state: "Karnataka",
    city: "Bengaluru",
    status: "Active",
    incorporationDate: "2018-05-12",
    companyType: "Private Limited"
  },
  {
    id: 5,
    companyName: "Tech Mahindra Systems Limited",
    cin: "U72900TN2012PTC567890",
    previousName: "Mahindra Tech Limited",
    state: "Tamil Nadu",
    city: "Chennai",
    status: "Active",
    incorporationDate: "2012-09-25",
    companyType: "Private Limited"
  }
];

describe('Text Normalization', () => {
  it('should normalize text to lowercase', () => {
    expect(normalizeText('INFOSYS')).toBe('infosys');
    expect(normalizeText('Tata')).toBe('tata');
  });

  it('should normalize company suffixes', () => {
    expect(normalizeText('Private Limited')).toContain('pvt ltd');
    expect(normalizeText('Pvt. Ltd.')).toContain('pvt ltd');
    expect(normalizeText('Limited')).toContain('ltd');
  });

  it('should handle extra spaces', () => {
    expect(normalizeText('Infosys   Technologies')).toBe('infosys technologies');
    expect(normalizeText('  Tata  ')).toBe('tata');
  });

  it('should normalize punctuation', () => {
    expect(normalizeText('Infosys, Technologies!')).toBe('infosys technologies');
    expect(normalizeText('Tech-Mahindra')).toBe('tech mahindra');
  });
});

describe('CIN Validation', () => {
  it('should identify valid CIN patterns', () => {
    expect(isCINQuery('U72900KA2020PTC123456')).toBe(true);
    expect(isCINQuery('L12345AB1990PLC999999')).toBe(true);
  });

  it('should reject invalid CIN patterns', () => {
    expect(isCINQuery('Infosys')).toBe(false);
    expect(isCINQuery('123456')).toBe(false);
    expect(isCINQuery('')).toBe(false);
  });

  it('should normalize CIN correctly', () => {
    expect(normalizeCIN('u72900ka2020ptc123456')).toBe('U72900KA2020PTC123456');
    expect(normalizeCIN('U72900 KA 2020 PTC 123456')).toBe('U72900KA2020PTC123456');
  });
});

describe('Search Functionality', () => {
  it('should find company by exact name', () => {
    const results = searchCompanies(mockCompanies, 'Infosys Technologies Limited');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].companyName).toBe('Infosys Technologies Limited');
  });

  it('should find company by partial name', () => {
    const results = searchCompanies(mockCompanies, 'Infosys');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some(c => c.companyName.includes('Infosys'))).toBe(true);
  });

  it('should handle misspellings (fuzzy search)', () => {
    const results = searchCompanies(mockCompanies, 'Infosy');
    expect(results.length).toBeGreaterThan(0);
  });

  it('should find company by previous name', () => {
    const results = searchCompanies(mockCompanies, 'Infosys Software Limited');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].companyName).toBe('Infosys Technologies Limited');
  });

  it('should find company by exact CIN', () => {
    const results = searchCompanies(mockCompanies, 'U72900KA2020PTC123456');
    expect(results.length).toBe(1);
    expect(results[0].cin).toBe('U72900KA2020PTC123456');
  });

  it('should handle lowercase queries', () => {
    const results = searchCompanies(mockCompanies, 'infosys');
    expect(results.length).toBeGreaterThan(0);
  });

  it('should handle uppercase queries', () => {
    const results = searchCompanies(mockCompanies, 'TATA');
    expect(results.length).toBeGreaterThan(0);
  });

  it('should handle queries with extra spaces', () => {
    const results = searchCompanies(mockCompanies, '  Wipro  Technologies  ');
    expect(results.length).toBeGreaterThan(0);
  });

  it('should handle queries with punctuation differences', () => {
    const results = searchCompanies(mockCompanies, 'Infosys Technologies');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some(c => c.companyName.includes('Infosys'))).toBe(true);
  });

  it('should return empty array for no matches', () => {
    const results = searchCompanies(mockCompanies, 'NonexistentCompany12345XYZ');
    expect(results).toEqual([]);
  });

  it('should return all companies for empty query', () => {
    const results = searchCompanies(mockCompanies, '');
    expect(results.length).toBe(mockCompanies.length);
  });

  it('should handle long queries safely', () => {
    const longQuery = 'A'.repeat(200);
    const results = searchCompanies(mockCompanies, longQuery);
    expect(Array.isArray(results)).toBe(true);
  });
});

describe('Filter Functionality', () => {
  it('should filter by state', () => {
    const results = searchCompanies(mockCompanies, '', { state: 'Karnataka' });
    expect(results.every(c => c.state === 'Karnataka')).toBe(true);
    expect(results.length).toBe(2);
  });

  it('should filter by status', () => {
    const results = searchCompanies(mockCompanies, '', { status: 'Active' });
    expect(results.every(c => c.status === 'Active')).toBe(true);
    expect(results.length).toBe(4);
  });

  it('should filter by both state and status', () => {
    const results = searchCompanies(mockCompanies, '', { 
      state: 'Karnataka', 
      status: 'Active' 
    });
    expect(results.every(c => c.state === 'Karnataka' && c.status === 'Active')).toBe(true);
    expect(results.length).toBe(2);
  });

  it('should combine search with state filter', () => {
    const results = searchCompanies(mockCompanies, 'Technologies', { state: 'Karnataka' });
    expect(results.every(c => c.state === 'Karnataka')).toBe(true);
    expect(results.length).toBeGreaterThan(0);
  });

  it('should combine search with status filter', () => {
    const results = searchCompanies(mockCompanies, 'Limited', { status: 'Active' });
    expect(results.every(c => c.status === 'Active')).toBe(true);
    expect(results.length).toBeGreaterThan(0);
  });

  it('should combine search with both filters', () => {
    const results = searchCompanies(mockCompanies, 'Technologies', { 
      state: 'Karnataka', 
      status: 'Active' 
    });
    expect(results.every(c => c.state === 'Karnataka' && c.status === 'Active')).toBe(true);
  });
});

describe('Utility Functions', () => {
  it('should get unique states', () => {
    const states = getUniqueStates(mockCompanies);
    expect(states).toContain('Karnataka');
    expect(states).toContain('Maharashtra');
    expect(states).toContain('Gujarat');
    expect(states).toContain('Tamil Nadu');
    expect(states.length).toBe(4);
  });

  it('should get unique statuses', () => {
    const statuses = getUniqueStatuses(mockCompanies);
    expect(statuses).toContain('Active');
    expect(statuses).toContain('Inactive');
    expect(statuses.length).toBe(2);
  });

  it('should calculate statistics correctly', () => {
    const stats = calculateStatistics(mockCompanies);
    expect(stats.totalCompanies).toBe(5);
    expect(stats.activeCompanies).toBe(4);
    expect(stats.statesRepresented).toBe(4);
  });
});

describe('Similar Company Names', () => {
  it('should distinguish between similar company names', () => {
    const results = searchCompanies(mockCompanies, 'Infosys');
    expect(results.length).toBeGreaterThan(0);
    // Should be able to identify by CIN
    const infosysTech = results.find(c => c.cin === 'U72900KA2020PTC123456');
    expect(infosysTech).toBeDefined();
  });
});

describe('Edge Cases', () => {
  it('should handle empty company array', () => {
    const results = searchCompanies([], 'Infosys');
    expect(results).toEqual([]);
  });

  it('should handle null/undefined queries safely', () => {
    const results = searchCompanies(mockCompanies, null);
    expect(Array.isArray(results)).toBe(true);
  });

  it('should handle special characters in queries', () => {
    const results = searchCompanies(mockCompanies, '@#$%^&*()');
    expect(Array.isArray(results)).toBe(true);
  });
});
