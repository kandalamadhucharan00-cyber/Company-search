/**
 * Normalize text for search matching
 * Handles common variations in company names and CINs
 */
export function normalizeText(text) {
  if (!text) return '';
  
  // Convert to lowercase
  let normalized = text.toLowerCase();
  
  // Trim and normalize whitespace
  normalized = normalized.trim().replace(/\s+/g, ' ');
  
  // Normalize punctuation
  normalized = normalized
    .replace(/[.,;:!?]/g, ' ')
    .replace(/['"`]/g, '')
    .replace(/\s+/g, ' ');
  
  // Normalize hyphens and dashes
  normalized = normalized.replace(/[-–—]/g, ' ');
  
  // Normalize common company suffixes
  const suffixMap = {
    'private limited': 'pvt ltd',
    'pvt ltd': 'pvt ltd',
    'pvt. ltd.': 'pvt ltd',
    'pvt.ltd': 'pvt ltd',
    'private ltd': 'pvt ltd',
    'pvt ltd.': 'pvt ltd',
    'limited': 'ltd',
    'ltd.': 'ltd',
    'llp': 'llp',
    'public limited': 'ltd'
  };
  
  // Replace suffixes
  for (const [original, replacement] of Object.entries(suffixMap)) {
    const regex = new RegExp(`\\b${original}\\b`, 'gi');
    normalized = normalized.replace(regex, replacement);
  }
  
  // Remove extra spaces again after replacements
  normalized = normalized.replace(/\s+/g, ' ').trim();
  
  return normalized;
}

/**
 * Normalize CIN for exact matching
 */
export function normalizeCIN(cin) {
  if (!cin) return '';
  return cin.toUpperCase().replace(/\s+/g, '');
}

/**
 * Check if a query looks like a CIN
 */
export function isCINQuery(query) {
  if (!query) return false;
  
  // CIN pattern: U/L followed by 5 digits, 2 letters, 4 digits, 3 letters, 6 digits
  const cinPattern = /^[UL]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/i;
  const normalizedQuery = normalizeCIN(query);
  
  return cinPattern.test(normalizedQuery);
}

/**
 * Prepare company data for search indexing
 */
export function prepareCompanyForSearch(company) {
  return {
    ...company,
    normalizedName: normalizeText(company.companyName),
    normalizedPreviousName: company.previousName ? normalizeText(company.previousName) : null,
    normalizedCIN: normalizeCIN(company.cin),
    normalizedState: normalizeText(company.state),
    normalizedCity: normalizeText(company.city),
  };
}
