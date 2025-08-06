import React from "react";
import "../css/ProductList.css";

function ProductList({ products, onAdd }) {
  return (
    <div className="product-list">
      <h2 className="product-title">Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <p>
              {product.name} - ₹{product.price}
            </p>
            <button onClick={() => onAdd(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}


export default ProductList;
