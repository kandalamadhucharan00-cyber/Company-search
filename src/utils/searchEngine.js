import Fuse from 'fuse.js';
import { normalizeText, normalizeCIN, isCINQuery } from './normalizeSearch';

/**
 * Configure and create Fuse.js instance for company search
 */
export function createSearchIndex(companies) {
  const options = {
    includeScore: true,
    threshold: 0.4, // Increased for better fuzzy matching
    ignoreLocation: true,
    useExtendedSearch: false,
    keys: [
      {
        name: 'cin',
        weight: 0.4
      },
      {
        name: 'companyName',
        weight: 0.35
      },
      {
        name: 'previousName',
        weight: 0.20
      },
      {
        name: 'state',
        weight: 0.03
      },
      {
        name: 'city',
        weight: 0.02
      }
    ]
  };

  return new Fuse(companies, options);
}

/**
 * Perform intelligent company search with exact match prioritization
 */
export function searchCompanies(companies, query, filters = {}) {
  // If no query, return all companies with filters applied
  if (!query || query.trim().length === 0) {
    return applyFilters(companies, filters);
  }

  const normalizedQuery = normalizeText(query);
  const normalizedCINQuery = normalizeCIN(query);

  // Check for exact CIN match first
  if (isCINQuery(query)) {
    const exactCINMatch = companies.filter(company => 
      normalizeCIN(company.cin) === normalizedCINQuery
    );
    
    if (exactCINMatch.length > 0) {
      return applyFilters(exactCINMatch, filters);
    }
  }

  // Check for exact company name match
  const exactNameMatches = companies.filter(company => {
    const companyNameNorm = normalizeText(company.companyName);
    const prevNameNorm = company.previousName ? normalizeText(company.previousName) : '';
    
    return companyNameNorm === normalizedQuery || prevNameNorm === normalizedQuery;
  });

  if (exactNameMatches.length > 0) {
    return applyFilters(exactNameMatches, filters);
  }

  // Partial match - check if query is contained in company name
  const partialMatches = companies.filter(company => {
    const companyNameNorm = normalizeText(company.companyName);
    const prevNameNorm = company.previousName ? normalizeText(company.previousName) : '';
    const queryNorm = normalizedQuery;
    
    return companyNameNorm.includes(queryNorm) || prevNameNorm.includes(queryNorm);
  });

  if (partialMatches.length > 0) {
    return applyFilters(partialMatches, filters);
  }

  // Fuzzy search using Fuse.js
  const fuse = createSearchIndex(companies);
  const fuseResults = fuse.search(query);

  // Filter results with reasonable score threshold
  const fuzzyMatches = fuseResults
    .filter(result => result.score < 0.6) // Only include good matches
    .map(result => result.item);

  return applyFilters(fuzzyMatches, filters);
}

/**
 * Apply state and status filters to results
 */
function applyFilters(companies, filters) {
  let filtered = [...companies];

  if (filters.state && filters.state !== 'all') {
    filtered = filtered.filter(company => company.state === filters.state);
  }

  if (filters.status && filters.status !== 'all') {
    filtered = filtered.filter(company => company.status === filters.status);
  }

  return filtered;
}

/**
 * Get unique states from companies
 */
export function getUniqueStates(companies) {
  const states = [...new Set(companies.map(c => c.state))];
  return states.sort();
}

/**
 * Get unique statuses from companies
 */
export function getUniqueStatuses(companies) {
  const statuses = [...new Set(companies.map(c => c.status))];
  return statuses.sort();
}

/**
 * Calculate statistics from companies
 */
export function calculateStatistics(companies) {
  const totalCompanies = companies.length;
  const activeCompanies = companies.filter(c => c.status === 'Active').length;
  const statesRepresented = new Set(companies.map(c => c.state)).size;

  return {
    totalCompanies,
    activeCompanies,
    statesRepresented
  };
}
