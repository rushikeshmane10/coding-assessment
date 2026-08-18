import React from 'react';

function SearchBar({
  value,
  onChange,
  placeholder = 'Search curated pieces...',
}) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>

        <input
          type="search"
          className="search-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />

        {value && (
          <button
            type="button"
            className="search-clear-btn"
            aria-label="Clear search"
            onClick={() => onChange({ target: { value: '' } })}
          >

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
