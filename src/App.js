import React, { useState, useEffect, useRef } from "react";
import products from "./data";
import Cart from "./components/Cart";
import ProductList from "./components/ProductList";
import Notification from "./components/Notification";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [notification, setNotification] = useState(null);
  const lastAction = useRef(null);
  const [highlightedId, setHighlightedId] = useState(null);

  useEffect(() => {
  const saved = localStorage.getItem("cart");
  if (saved) {
    try {
      const parsedCart = JSON.parse(saved);
      if (Array.isArray(parsedCart)) {
        setCart(parsedCart);
      } else {
        console.warn("Saved cart is not a valid array");
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage:", error);
    }
  }
}, []);


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // add item to cart
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      let updatedCart;
      if (existing) {
        updatedCart = prevCart.map((item) =>
          item.id === product.id ? product : item
        );
        setNotification(`Updated ${product.name} in cart`);
        lastAction.current = { type: "update", oldItem: existing };
      } else {
        updatedCart = [...prevCart, product];
        setNotification(`${product.name} added to cart`);
      }

      setHighlightedId(product.id);
      setTimeout(() => setHighlightedId(null), 1000);

      return updatedCart;
    });
  };

  // remove item from cart
  const handleRemove = (id) => {
    const removedItem = cart.find((item) => item.id === id);
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    setNotification(`Removed ${removedItem.name} from cart`);
    lastAction.current = { type: "remove", item: removedItem };
  };

  return (
    <>
      <h1 className="app-title">Shopping Cart</h1>
      <div className="app-container">
        <div className="product-panel">
          <ProductList
            products={products}
            onAdd={handleAddToCart}
            cart={cart}
          ></ProductList>
        </div>
        <div className="cart-panel">
          <Cart cart={cart} onRemove={handleRemove}  highlightedId={highlightedId}></Cart>
          {notification && (
            <Notification
              message={notification}
              onClose={() => setNotification(null)}
            ></Notification>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
