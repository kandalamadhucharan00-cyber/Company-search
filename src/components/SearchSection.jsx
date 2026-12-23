import SearchBar from './SearchBar';

export default function SearchSection({ searchQuery, onSearchChange, onClearSearch }) {
  const exampleSearches = [
    { label: 'Infosys', query: 'Infosys' },
    { label: 'Tata Technologies', query: 'Tata Technologies' },
    { label: 'U72900KA2020PTC123456', query: 'U72900KA2020PTC123456' }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Text */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Find the right company. Faster.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Search India's company records by name, CIN or previous registered name. 
            Even approximate spellings work.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
            onClear={onClearSearch}
          />
        </div>

        {/* Example Searches */}
        <div className="flex flex-wrap justify-center items-center gap-3">
          <span className="text-sm text-gray-500">Try searching:</span>
          {exampleSearches.map((example, index) => (
            <button
              key={index}
              onClick={() => onSearchChange(example.query)}
              className="text-sm px-3 py-1 bg-white border border-gray-200 rounded-full hover:border-primary-500 hover:text-primary-600 transition-colors"
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
