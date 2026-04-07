import React, { useMemo } from 'react';

const InventoryTable = ({ items, loading, error }) => {
  // Memoize the table rows to prevent unnecessary re-renders
  const tableRows = useMemo(() => {
    if (!items || items.length === 0) return [];
    return items.map((item) => (
      <tr key={item.id} className="inventory-row">
        <td>
          <span className="product-name">{item.productName}</span>
        </td>
        <td>
          <span className="category-badge">{item.category}</span>
        </td>
        <td>
          <span className="price">₹{item.price.toFixed(2)}</span>
        </td>
        <td>
          <span
            className={`qty-badge ${
              item.quantity < 10 ? 'low' : ''
            }`}
          >
            {item.quantity} units
          </span>
        </td>
        <td>
          <span className="supplier">{item.supplierName}</span>
        </td>
        <td>
          <span className="city">{item.city}</span>
        </td>
      </tr>
    ));
  }, [items]);

  if (loading) {
    return (
      <div className="inventory-loading">
        <div className="loading-message">Loading inventory...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="inventory-error">
        <p>⚠️ Error loading inventory: {error}</p>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="inventory-empty">
        📭 No products found. Try adjusting your search or filters.
      </div>
    );
  }

  return (
    <div className="inventory-container">
      <div className="results-summary">
        Found <strong>{items.length}</strong> product{items.length !== 1 ? 's' : ''}
      </div>
      <div className="inventory-table-responsive">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Supplier</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {tableRows}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default React.memo(InventoryTable);
