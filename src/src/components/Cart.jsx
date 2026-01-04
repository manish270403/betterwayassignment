import React from "react";

export default function Cart({ cart, updateQty, onBuy }) {
  const items = Object.values(cart);
  const totalItems = items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = items.reduce((s, i) => s + i.qty * i.price, 0);

  if (items.length === 0) {
    return (
      <div className="cart">
        <h2>Cart</h2>
        <p className="empty">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Cart</h2>

      {items.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <div>
            <button onClick={() => updateQty(item.id, -1)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.id, 1)}>+</button>
          </div>
          <span>₹ {(item.qty * item.price).toFixed(2)}</span>
        </div>
      ))}

      <div className="cart-total">
        <strong>Total Items:</strong> {totalItems} <br />
        <strong>Total Price:</strong> ₹ {totalPrice.toFixed(2)}
      </div>

      {/* Buy Button */}
      <button className="buy-btn" onClick={onBuy}>
        Buy
      </button>
    </div>
  );
}
