import { Search, Database, Filter, Building2 } from 'lucide-react';

export default function EmptyState({ type = 'no-results', onClearFilters, onClearSearch }) {
  // Initial welcome state when no search query
  if (type === 'initial') {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-primary-50 rounded-full p-6 mb-6">
          <Building2 className="w-12 h-12 text-primary-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Start your company search</h3>
        <p className="text-gray-600 text-center max-w-md mb-6">
          Enter a company name, CIN or previous registered name to explore the company registry.
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 max-w-md">
          <p className="text-sm font-medium text-gray-700 mb-2">Try searching for:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Company names (e.g., "Infosys", "Tata")</li>
            <li>• Previous company names</li>
            <li>• CIN numbers (e.g., "U72900KA2020PTC123456")</li>
            <li>• Partial names or abbreviations</li>
          </ul>
        </div>
      </div>
    );
  }

  if (type === 'no-results') {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-gray-100 rounded-full p-6 mb-6">
          <Search className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No companies found</h3>
        <p className="text-gray-600 text-center max-w-md mb-4">
          We couldn't find a company matching your search.
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 max-w-md mb-6">
          <p className="text-sm font-medium text-gray-700 mb-2">Suggestions:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Check the spelling</li>
            <li>• Try a shorter company name</li>
            <li>• Search using the CIN</li>
            <li>• Try the previous registered name</li>
            <li>• Remove active filters</li>
          </ul>
        </div>
        <div className="flex gap-3">
          {onClearSearch && (
            <button
              onClick={onClearSearch}
              className="px-4 py-2 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
            >
              Clear Search
            </button>
          )}
          {onClearFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
    );
  }

  if (type === 'no-data') {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-gray-100 rounded-full p-6 mb-6">
          <Database className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No data available</h3>
        <p className="text-gray-600 text-center max-w-md">
          Company data is currently unavailable. Please check back later.
        </p>
      </div>
    );
  }

  if (type === 'filtered-out') {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-gray-100 rounded-full p-6 mb-6">
          <Filter className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No matches with current filters</h3>
        <p className="text-gray-600 text-center max-w-md mb-6">
          Your search found results, but none match the selected filters. Try broadening your filter criteria.
        </p>
        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="px-4 py-2 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return null;
}
