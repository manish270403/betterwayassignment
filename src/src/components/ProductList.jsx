import React from "react";
import ProductCard from "./ProductCard";
import "../App.css";


export default function ProductList({ products, addToCart }) {
  if (products.length === 0) {
    return <p className="empty">No products found</p>;
  }

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}
