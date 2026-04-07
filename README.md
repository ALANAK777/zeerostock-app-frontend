# Zerostack Frontend - Inventory Search Interface

React 18 + Vite inventory management UI with real-time search, filtering, and responsive design.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Product search input with debouncing
│   │   ├── FilterPanel.jsx     # Category and price range filters
│   │   ├── InventoryTable.jsx  # Product table with memoization
│   │   └── LoadingSpinner.jsx  # Loading indicator
│   ├── pages/
│   │   └── SearchPage.jsx      # Main search interface
│   ├── hooks/
│   │   ├── useInventorySearch.js # Custom search state management
│   │   └── useDebounce.js        # Debouncing utility hook
│   ├── services/
│   │   └── api.js              # Axios API client
│   ├── App.jsx                 # Root component
│   ├── App.css                 # Minimal styling
│   └── index.css               # Global black/white theme
├── public/
├── vite.config.js              # Vite configuration
├── .env.local                  # Environment variables
├── package.json                # Dependencies
└── index.html                  # Entry point
```

## Key Features

- **Real-time Search**: Debounced product search with 300ms delay
- **Smart Filtering**: Category selection + price range filtering
- **Performance Optimized**: React.memo and useMemo for fast renders
- **Responsive Design**: Professional black/white theme
- **Smooth Interactions**: No lag during typing or filtering

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure API URL

Update `.env.local`:
```
VITE_API_URL=https://zeerostock-app-backend.vercel.app/api
```

For local development:
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm run dev
```

Access at: `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

---

## Component Overview

### SearchPage (Main Component)
- Orchestrates all search functionality
- Manages loading state and error handling
- Wrapped with React.memo for optimization

### SearchBar
- **Input**: User types product name
- **Debouncing**: 300ms delay before API call
- **Local State**: Instant input feedback
- **Parent Update**: Debounced parent state for smooth UX

### FilterPanel
- **Category Filter**: Dropdown selection
- **Price Range**: Min and max price inputs
- **Debouncing**: 300ms delay on filter changes
- **Local State**: Immediate UI feedback

### InventoryTable
- **Memoized Rows**: useMemo prevents unnecessary re-renders
- **Pagination**: Displays 10 products per page
- **Currency**: Prices displayed in Indian Rupees (₹)
- **Responsive**: Horizontal scroll on mobile

### LoadingSpinner
- **Animated**: Smooth loading animation
- **Memoized**: Prevents unnecessary reflows

---

## Custom Hooks

### useInventorySearch
Central state management for search functionality.

```javascript
const {
  items,              // Array of products
  loading,            // Loading state
  error,              // Error message
  searchTerm,         // Current search query
  filters,            // Current filters (category, minPrice, maxPrice)
  onSearchChange,     // Update search term
  onFilterChange      // Update filters
} = useInventorySearch();
```

**Data Mapping:**
- Backend: `product_name` → Frontend: `productName`
- Backend: `supplier_id.name` → Frontend: `supplierName`
- Prices: Already in INR from database

### useDebounce
Delays callback execution to batch rapid changes.

```javascript
const debouncedSearch = useDebounce((value) => {
  performSearch(value);
}, 300); // 300ms delay
```

---

## Performance Optimization

**Debouncing (300ms):**
- Search input typing
- Category filter changes
- Price range adjustments

**Memoization:**
- `SearchPage` - Wrapped with React.memo
- `FilterPanel` - Wrapped with React.memo
- `InventoryTable` - Wrapped with React.memo
- `LoadingSpinner` - Wrapped with React.memo
- Table rows - Memoized with useMemo

**Result:**
- Typing latency: ~0ms (local state)
- API call delay: 300ms (debounced)
- Table render: <50ms (memoized)

---

## API Communication

Axios client configured with:
```javascript
baseURL: process.env.VITE_API_URL
```

**Search Endpoint:**
```
GET /api/search?q=laptop&category=Electronics&minPrice=50000&maxPrice=150000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "123",
      "product_name": "Laptop - Dell XPS",
      "category": "Electronics",
      "price": 107899.17,
      "supplier_id": {
        "_id": "456",
        "name": "TechSupply Co"
      }
    }
  ]
}
```

---

## Deployment

**Deployed on Vercel:**
https://zerostock-app.vercel.app

**Environment Variables in Vercel:**
- `VITE_API_URL` - Backend API URL

---

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Axios** - HTTP client
- **React Hooks** - State management (useState, useCallback, useMemo)

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
