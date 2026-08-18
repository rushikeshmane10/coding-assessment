import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useData } from '../state/DataContext';
import { FixedSizeList } from 'react-window';
import useDebounce from '../hooks/useDebounce';
import useGridMetrics from '../hooks/useGridMetrics';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import './Items.css';

const PAGE_LIMIT = 8;
const SEARCH_DEBOUNCE_MS = 700;

function Items() {
  const { items, loading, fetchItems, totalPages, total } = useData();

  const [searchInput, setSearchInput] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const containerRef = useRef(null);
  const { columns, width } = useGridMetrics(containerRef);

  const debouncedSearch = useDebounce(searchInput, SEARCH_DEBOUNCE_MS);
  const previousSearchRef = useRef(debouncedSearch);

  const calculatedTotalPages =
    totalPages != null
      ? totalPages
      : total != null
        ? Math.ceil(total / PAGE_LIMIT)
        : 0;

  // Chunk items into rows based on responsive column count
  const rows = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < items.length; i += columns) {
      chunks.push(items.slice(i, i + columns));
    }
    return chunks;
  }, [items, columns]);

  // Compute exact card and row dimensions for FixedSizeList
  const colGap = columns === 4 || columns === 3 ? 24 : 16;
  const rowGap = columns === 4 || columns === 3 ? 48 : 32;
  const cardWidth = Math.max(0, (width - colGap * (columns - 1)) / columns);
  const cardHeight = Math.round(cardWidth * 1.25 + 80);
  const rowHeight = cardHeight + rowGap;
  const totalGridHeight = rows.length * rowHeight;

  useEffect(() => {
    const searchChanged = previousSearchRef.current !== debouncedSearch;

    if (searchChanged) {
      previousSearchRef.current = debouncedSearch;
      if (currentPage !== 1) {
        setCurrentPage(1);
        return;
      }
    }

    const controller = new AbortController();

    fetchItems({
      q: debouncedSearch,
      page: currentPage,
      limit: PAGE_LIMIT,
      mode: 'replace',
      signal: controller.signal,
    }).catch((error) => {
      if (error?.name !== 'AbortError') {
        console.error(error);
      }
    });

    return () => {
      controller.abort();
    };
  }, [debouncedSearch, currentPage, fetchItems]);

  const handlePageChange = (page) => {
    if (
      page < 1 ||
      page > calculatedTotalPages ||
      page === currentPage ||
      loading
    ) {
      return;
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="items-page-wrapper">
      <div className="items-container" ref={containerRef}>
        <SearchBar
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        {loading && items.length === 0 ? (
          <p className="loading-state">Loading items...</p>
        ) : items.length === 0 ? (
          <p className="empty-state">No items found.</p>
        ) : (
          <>
            <div className="products-grid-virtualized">
              <FixedSizeList
                height={totalGridHeight}
                itemCount={rows.length}
                itemSize={rowHeight}
                width="100%"
                style={{ overflow: 'visible' }}
              >
                {({ index, style }) => {
                  const row = rows[index];
                  if (!row) return null;

                  return (
                    <div
                      style={{ ...style, height: cardHeight }}
                      className="grid-row"
                    >
                      {row.map((item) => (
                        <ProductCard key={item.id} item={item} />
                      ))}
                    </div>
                  );
                }}
              </FixedSizeList>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={calculatedTotalPages}
              onPageChange={handlePageChange}
              loading={loading}
            />
          </>
        )}

        {loading && items.length > 0 && (
          <div className="loading-more">Loading items...</div>
        )}
      </div>
    </div>
  );
}

export default Items;