import React, { useState } from 'react';
import useDebounce from '../hooks/useDebounce';

const SearchBar = ({ onSearchChange, searchTerm }) => {
  const [inputValue, setInputValue] = useState(searchTerm);

  const debouncedSearch = useDebounce((value) => {
    onSearchChange(value);
  }, 300);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setInputValue('');
    onSearchChange('');
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Search by product name, category, supplier..."
          className="search-input"
          onChange={handleChange}
          value={inputValue}
        />
        {inputValue && (
          <button
            className="clear-button"
            onClick={handleClear}
            title="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
