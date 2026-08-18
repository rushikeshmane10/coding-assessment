import React, { createContext, useCallback, useContext, useState } from 'react';
import { apiConfig } from '../config/appConfig';

const DataContext = createContext();

const emptyListState = {
  items: [],
  total: 0,
  page: 1,
  limit: 20,
  hasMore: false,
};

export function DataProvider({ children }) {
  const [listState, setListState] = useState(emptyListState);
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(async ({ q = '', page = 1, limit = 20, signal, mode = 'replace' } = {}) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      params.set('page', String(page));
      params.set('limit', String(limit));

      // Absolute URL (via appConfig) — unlike ItemDetail.jsx which uses relative /api/ through the Vite proxy.
      const res = await fetch(`${apiConfig.baseUrl}/items?${params}`, { signal });
      if (!res.ok) {
        throw new Error(`Failed to fetch items: ${res.status}`);
      }
      const json = await res.json();
      setListState((prevState) => {
        if (mode === 'append') {
          return {
            ...json,
            items: [...prevState.items, ...json.items],
          };
        }
        return json;
      });
    } catch (err) {
      if (err.name === 'AbortError') return;
      throw err;
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  return (
    <DataContext.Provider value={{ ...listState, loading, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
