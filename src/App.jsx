import { useCompanySearch } from './hooks/useCompanySearch';
import Navbar from './components/Navbar';
import SearchSection from './components/SearchSection';
import Statistics from './components/Statistics';
import FilterSection from './components/FilterSection';
import CompanyList from './components/CompanyList';
import Footer from './components/Footer';
import ExportButton from './components/ExportButton';

function App() {
  const {
    companies,
    allCompanies,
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
  } = useCompanySearch();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <Navbar />

      {/* Search Hero Section */}
      <SearchSection
        searchQuery={searchQuery}
        onSearchChange={updateSearchQuery}
        onClearSearch={clearSearch}
      />

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Statistics */}
          {!loading && !error && (
            <div className="mb-12">
              <Statistics statistics={statistics} />
            </div>
          )}

          {/* Filters and Export */}
          {!loading && !error && (
            <div className="mb-8 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex-1 w-full">
                <FilterSection
                  filters={filters}
                  availableStates={availableStates}
                  availableStatuses={availableStatuses}
                  onFilterChange={updateFilters}
                  onClearFilters={clearFilters}
                  hasActiveFilters={hasActiveFilters}
                />
              </div>
              <div className="flex-shrink-0">
                <ExportButton
                  allCompanies={allCompanies}
                  filteredCompanies={companies}
                  hasFilters={hasActiveFilters || searchQuery.trim().length > 0}
                />
              </div>
            </div>
          )}

          {/* Company Results */}
          <div id="companies">
            <CompanyList
              companies={companies}
              loading={loading}
              error={error}
              hasActiveFilters={hasActiveFilters}
              searchQuery={searchQuery}
              onClearFilters={clearFilters}
              onClearSearch={clearSearch}
              onRetry={retryLoading}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
