import { useState, useCallback, useEffect, useRef } from 'react';
import { searchInventory } from '../services/api';

const useInventorySearch = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    minPrice: null,
    maxPrice: null
  });

  const performSearch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = {};

      if (searchTerm) {
        params.q = searchTerm;
      }

      if (filters.category) {
        params.category = filters.category;
      }

      if (filters.minPrice !== null && filters.minPrice !== undefined) {
        params.minPrice = filters.minPrice;
      }

      if (filters.maxPrice !== null && filters.maxPrice !== undefined) {
        params.maxPrice = filters.maxPrice;
      }

      const response = await searchInventory(params);
      const rawData = Array.isArray(response.data.data) ? response.data.data : [];
      
      // Map backend fields to frontend expected fields
      const mappedData = rawData.map((item) => ({
        id: item._id,
        productName: item.product_name,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
        supplierName: item.supplier_id?.name || 'Unknown',
        city: item.supplier_id?.city || 'Unknown',
      }));
      
      setItems(mappedData);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Failed to search inventory'
      );
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filters]);

  useEffect(() => {
    performSearch();
  }, [performSearch]);

  const handleSearch = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  return {
    items,
    loading,
    error,
    searchTerm,
    filters,
    handleSearch,
    handleFilterChange
  };
};

export default useInventorySearch;
