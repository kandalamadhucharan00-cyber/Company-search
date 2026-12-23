import CompanyCard from './CompanyCard';
import EmptyState from './EmptyState';

export default function CompanyList({ 
  companies, 
  loading, 
  error, 
  hasActiveFilters,
  searchQuery,
  onClearFilters,
  onClearSearch,
  onRetry
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-primary-600 mb-4"></div>
          <p className="text-gray-600">Loading companies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
          <h3 className="text-lg font-semibold text-red-900 mb-2">Unable to Load Company Data</h3>
          <p className="text-red-700 mb-4">
            There was a problem loading the company registry. Please try again.
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  if (companies.length === 0) {
    if (searchQuery || hasActiveFilters) {
      return (
        <EmptyState 
          type="no-results" 
          onClearFilters={hasActiveFilters ? onClearFilters : null}
          onClearSearch={searchQuery ? onClearSearch : null}
        />
      );
    }
    return <EmptyState type="initial" />;
  }

  return (
    <div>
      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-gray-600">
          {companies.length === 1 
            ? '1 company found'
            : `${companies.length.toLocaleString()} companies found`
          }
        </p>
      </div>

      {/* Company Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <CompanyCard key={company.id} company={company} isDemoData={true} />
        ))}
      </div>
    </div>
  );
}
