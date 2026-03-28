import React from 'react'

const stars = (r) => {
  const s = Math.round(r)
  return '★'.repeat(s) + '☆'.repeat(5 - s)
}

const ProductCard = ({ product, index, isFaved, onWishlist, onCart }) => {
  const inr = Math.round(product.price * 83)

  return (
    <div className="card" style={{ animationDelay: `${index * 0.04}s` }}>
      <div className="card-img-wrap">
        <span className="card-cat">
          {product.category.replace("'s clothing", "'s")}
        </span>
        <img src={product.image} alt={product.title} loading="lazy" />
        <button
          className={`card-fav ${isFaved ? 'faved' : ''}`}
          onClick={() => onWishlist(product.id, product.title)}
        >
          {isFaved ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="card-title">{product.title}</div>

      <div className="card-meta">
        <div className="card-price">
          ₹{inr.toLocaleString()}
          <span> / ${product.price}</span>
        </div>
        <div className="card-rating">
          <span className="star">{stars(product.rating.rate)}</span>
          {product.rating.rate}
        </div>
      </div>

      <button className="card-btn" onClick={() => onCart(product.title)}>
        + Add to Cart
      </button>
    </div>
  )
}

export default ProductCard