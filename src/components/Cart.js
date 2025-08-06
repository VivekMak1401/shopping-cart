import React from "react";
import "../css/Cart.css";

function Cart({ cart, onRemove, highlightedId }) {
  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="cart">
      <h2>Cart</h2>
      <div className="cart-summary">
        <span>
          <strong>Total Items:</strong> {cart.length}
        </span>
        <span>
          <strong>Total Price:</strong> ₹{totalPrice}
        </span>
      </div>
      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id}  className={`cart-item ${
                highlightedId === item.id ? "highlight-border" : ""
              }`}>
              <p>
                {item.name} = ₹{item.price}
              </p>
              <button onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default Cart;
