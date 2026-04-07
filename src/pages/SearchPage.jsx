import React from 'react';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import InventoryTable from '../components/InventoryTable';
import LoadingSpinner from '../components/LoadingSpinner';
import useInventorySearch from '../hooks/useInventorySearch';

const SearchPage = () => {
  const {
    items,
    loading,
    error,
    searchTerm,
    filters,
    handleSearch,
    handleFilterChange
  } = useInventorySearch();

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>📦 Inventory Search</h1>
        <p>Find and manage your inventory with advanced filtering</p>
      </div>

      <div className="search-container">
        <FilterPanel onFilterChange={handleFilterChange} filters={filters} />

        <div className="search-main">
          <SearchBar onSearchChange={handleSearch} searchTerm={searchTerm} />
          
          {loading ? (
            <LoadingSpinner message="Searching inventory..." />
          ) : (
            <InventoryTable items={items} loading={loading} error={error} />
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(SearchPage);
