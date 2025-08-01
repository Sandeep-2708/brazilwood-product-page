import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={onClose}>✕</button>
      </div>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-body">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <div>{item.name}</div>
              <div>₹{item.price} × {item.quantity}</div>
            </div>
          ))}
          <div className="cart-total">Total: ₹{total}</div>

          <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
          <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
        </div>
      )}
    </div>
  );
}
