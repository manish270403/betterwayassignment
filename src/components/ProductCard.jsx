import React from "react";

export default function ProductCard({ product, addToCart }) {
  const { title, price, image, stock } = product;

  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>

      <p className="price">₹ {price.toFixed(2)}</p>

      {/* Stock info with count */}
      {stock > 0 ? (
        <p className="in">
          In Stock <span className="stock-count">({stock} items)</span>
        </p>
      ) : (
        <p className="out">Out of Stock</p>
      )}

      <button
        disabled={stock === 0}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
