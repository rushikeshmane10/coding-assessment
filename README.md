# Engineering Challenge - Optimized Product Listing

A full-stack application demonstrating modern optimization techniques and best practices in React and Node.js.

---

## ✨ Optimization Techniques & Best Practices

### Frontend Optimizations

- **Debouncing**: Search input debounced at 700ms to reduce API calls
- **Virtualization**: React Window's `FixedSizeList` for efficient rendering of large lists
- **Responsive Grid**: `useGridMetrics` hook with ResizeObserver for adaptive column layout
- **Memoization**: `useMemo` for chunking items based on responsive columns
- **Pagination**: Server-side pagination with customizable page/limit

### Backend Optimizations

- **Async I/O**: Non-blocking file operations with `fs.promises` instead of `fs.readFileSync`
- **Caching Strategy**: Stats endpoint caches computed results and invalidates on data changes
- **Query Optimization**: Server-side filtering and pagination reduce payload size
- **Input Validation**: Safe parameter parsing with bounds checking and type validation

### Best Practices

- **Custom Hooks**: Reusable logic in `useDebounce`, `useGridMetrics`
- **State Management**: Context API (`DataContext`) for centralized data flow
- **Memory Management**: Proper cleanup in `useEffect` (timeouts, observers, event listeners)
- **Component Separation**: Modular structure (ProductCard, SearchBar, Pagination)
- **Error Handling**: Try-catch blocks and error propagation via Express middleware
- **Separation of Concerns**: Utilities layer (`dataStore.js`, `stats.js`) for business logic

---

## Quick Start

# Terminal 1

cd backend
npm install
npm start

# Terminal 2

cd frontend
npm install
npm start

```

> The frontend proxies `/api` requests to `http://localhost:4001`.
```
