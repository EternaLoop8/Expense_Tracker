import { Search, X } from "lucide-react"
import { useState } from "react"

const Searchbar = ({placeholder = 'Search...', onSearch}) => {
  const[query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(onSearch){
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    if(onSearch){
      onSearch('');
    }
  };

  return (
    <form onSubmit={handleSubmit}
      className="w-full max-w-md"
    >
      <div className="relative flex items-center">
        {/* Left Search Icon */}
        <Search 
          className="w-5 h-5 text-gray-400 absolute left-3 pointer-events-none"
        />

        {/* Input Field */}
        <input 
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (onSearch) onSearch(e.target.value);
          }}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />

        {/* Clear Button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

    </form>
  )
}

export default Searchbar