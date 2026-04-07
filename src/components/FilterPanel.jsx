import React, { useState, useCallback } from 'react';
import useDebounce from '../hooks/useDebounce';

const FilterPanel = ({ onFilterChange, filters }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [localCategory, setLocalCategory] = useState(filters.category || '');
  const [localMinPrice, setLocalMinPrice] = useState(filters.minPrice || '');
  const [localMaxPrice, setLocalMaxPrice] = useState(filters.maxPrice || '');

  const debouncedFilterChange = useDebounce((newFilters) => {
    onFilterChange(newFilters);
  }, 300);

  const handleCategoryChange = useCallback((e) => {
    const value = e.target.value;
    setLocalCategory(value);
    debouncedFilterChange({
      ...filters,
      category: value
    });
  }, [filters, debouncedFilterChange]);

  const handleMinPriceChange = useCallback((e) => {
    const value = e.target.value;
    setLocalMinPrice(value);
    debouncedFilterChange({
      ...filters,
      minPrice: value ? parseFloat(value) : null
    });
  }, [filters, debouncedFilterChange]);

  const handleMaxPriceChange = useCallback((e) => {
    const value = e.target.value;
    setLocalMaxPrice(value);
    debouncedFilterChange({
      ...filters,
      maxPrice: value ? parseFloat(value) : null
    });
  }, [filters, debouncedFilterChange]);

  const handleReset = useCallback(() => {
    setLocalCategory('');
    setLocalMinPrice('');
    setLocalMaxPrice('');
    onFilterChange({
      category: '',
      minPrice: null,
      maxPrice: null
    });
  }, [onFilterChange]);

  const activeFilterCount =
    (localCategory ? 1 : 0) +
    (localMinPrice ? 1 : 0) +
    (localMaxPrice ? 1 : 0);

  const categories = [
    'Electronics',
    'Clothing',
    'Books',
    'Home & Garden',
    'Sports',
    'Toys',
    'Food & Beverages',
    'Health & Beauty'
  ];

  return (
    <div className="filter-sidebar">
      <div className="filter-panel">
        <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
          <h3>
            🔍 Filters
            {activeFilterCount > 0 && (
              <span className="filter-badge">{activeFilterCount}</span>
            )}
          </h3>
          <span className={`chevron ${isOpen ? 'open' : ''}`}>▼</span>
        </div>

        {isOpen && (
          <div className="filter-content">
            <div className="filter-group">
              <label htmlFor="category-select">Category</label>
              <select
                id="category-select"
                className="filter-select"
                value={localCategory}
                onChange={handleCategoryChange}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range</label>
              <div className="price-inputs">
                <input
                  type="number"
                  className="price-input"
                  placeholder="Min"
                  value={localMinPrice}
                  onChange={handleMinPriceChange}
                />
                <span className="price-separator">-</span>
                <input
                  type="number"
                  className="price-input"
                  placeholder="Max"
                  value={localMaxPrice}
                  onChange={handleMaxPriceChange}
                />
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="filter-actions">
                <button className="reset-button" onClick={handleReset}>
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(FilterPanel);
