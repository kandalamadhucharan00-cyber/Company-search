import { useState, useEffect, useMemo } from 'react';
import { searchCompanies, getUniqueStates, getUniqueStatuses, calculateStatistics } from '../utils/searchEngine';

/**
 * Custom hook for company search with filtering
 */
export function useCompanySearch() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    state: 'all',
    status: 'all'
  });

  // Load companies data
  useEffect(() => {
    const loadCompanies = async () => {
      try {
        setLoading(true);
        const response = await fetch('/companies.json');
        
        if (!response.ok) {
          throw new Error('Failed to load companies data');
        }
        
        const data = await response.json();
        setCompanies(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error loading companies:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCompanies();
  }, []);
  const filteredCompanies = useMemo(() => {
    if (companies.length === 0) return [];
    return searchCompanies(companies, searchQuery, filters);
  }, [companies, searchQuery, filters]);

  // Calculate statistics
  const statistics = useMemo(() => {
    if (companies.length === 0) return { totalCompanies: 0, activeCompanies: 0, statesRepresented: 0 };
    return calculateStatistics(companies);
  }, [companies]);

  // Get unique states for filter
  const availableStates = useMemo(() => {
    if (companies.length === 0) return [];
    return getUniqueStates(companies);
  }, [companies]);

  // Get unique statuses for filter
  const availableStatuses = useMemo(() => {
    if (companies.length === 0) return [];
    return getUniqueStatuses(companies);
  }, [companies]);

  // Update search query
  const updateSearchQuery = (query) => {
    setSearchQuery(query);
  };

  // Update filters
  const updateFilters = (newFilters) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters
    }));
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      state: 'all',
      status: 'all'
    });
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
  };

  // Retry loading companies
  const retryLoading = () => {
    setError(null);
    setLoading(true);
    loadCompaniesData();
  };

  // Load companies function (extracted for retry)
  const loadCompaniesData = async () => {
    try {
      const response = await fetch('/companies.json');
      
      if (!response.ok) {
        throw new Error('Failed to load companies data');
      }
      
      const data = await response.json();
      setCompanies(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error loading companies:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load companies data on mount
  useEffect(() => {
    loadCompaniesData();
  }, []);

  // Check if any filters are active
  const hasActiveFilters = filters.state !== 'all' || filters.status !== 'all';

  return {
    companies: filteredCompanies,
    allCompanies: companies,
    loading,
    error,
    searchQuery,
    filters,
    statistics,
    availableStates,
    availableStatuses,
    hasActiveFilters,
    updateSearchQuery,
    updateFilters,
    clearFilters,
    clearSearch,
    retryLoading
  };
}
