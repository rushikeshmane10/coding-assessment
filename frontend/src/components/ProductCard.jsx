import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ item, onWishlistClick }) {
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onWishlistClick) {
      onWishlistClick(item);
    }
  };

  return (
    <Link to={`/items/${item.id}`} className="product-card">
      <div className="product-card-image-wrap">
        {item.img ? (
          <img
            src={item.img}
            alt={item.name}
            className="product-card-img"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              if (e.currentTarget.nextElementSibling) {
                e.currentTarget.nextElementSibling.style.display = 'block';
              }
            }}
          />
        ) : null}
        <div
          className="product-card-img-placeholder"
          style={{ display: item.img ? 'none' : 'block' }}
        />
        <button
          type="button"
          className="wishlist-btn"
          aria-label="Add to wishlist"
          onClick={handleWishlist}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.5 4.04 3 5.5l7 7Z" />
          </svg>
        </button>
      </div>

      <div className="product-card-info">
        {item.category && (
          <p className="item-category">{item.category}</p>
        )}
        <h3 className="item-name">{item.name}</h3>
        {item.price != null && (
          <p className="item-price">${item.price}</p>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
