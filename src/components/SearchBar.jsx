import { Search, X } from 'lucide-react';

const MAX_QUERY_LENGTH = 200;

export default function SearchBar({ value, onChange, onClear }) {
  const handleChange = (e) => {
    const newValue = e.target.value;
    // Limit input length to prevent layout issues
    if (newValue.length <= MAX_QUERY_LENGTH) {
      onChange(newValue);
    }
  };

  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Enter company name, CIN or previous name..."
        maxLength={MAX_QUERY_LENGTH}
        className="w-full pl-12 pr-12 py-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
      />
      
      {value && (
        <button
          onClick={onClear}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
