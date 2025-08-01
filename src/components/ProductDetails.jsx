import React, { useState } from 'react';
import './ProductDetails.css';
import { useCart } from '../contexts/CartContext';

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: 1,
      name: 'Brazilian Wood Plant',
      price: 499,
      quantity
    });
    alert('Item added to cart!');
  };

  return (
    <div className="details">
      <h1>Brazilian Wood Plant</h1>
      <p className="rating">⭐ 4.8 (119 Reviews)</p>
      <p className="price">₹499 <span className="old">₹1,999</span> (76% OFF)</p>

      <div>
        <label>Select Planter:</label>
        <div className="options">
          <button>Lotus Bowl</button>
          <button>Concrete Bowl</button>
        </div>
        <label>Select Statue:</label>
        <div className="options">
          <button>None</button>
          <button>Buddha</button>
          <button>Monk</button>
        </div>
      </div>

      <div className="quantity">
        <button onClick={() => setQuantity(q => Math.max(q - 1, 1))}>-</button>
        <span>{quantity}</span>
        <button onClick={() => setQuantity(q => q + 1)}>+</button>
      </div>

      <div className="actions">
        <button className="cart">Add To Cart</button>
        <button className="buy">Buy Now</button>
      </div>
    </div>
  );
}
