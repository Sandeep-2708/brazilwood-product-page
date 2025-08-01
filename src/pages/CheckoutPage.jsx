import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="checkout-success">
        <h2>🎉 Order placed successfully!</h2>
        <p>Thanks {form.name}, your plants are on the way!</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-form">
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" required value={form.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" required value={form.email} onChange={handleChange} />
          <textarea name="address" placeholder="Shipping Address" required value={form.address} onChange={handleChange} />
          <button type="submit">Place Order</button>
        </form>
      </div>

      <div className="checkout-summary">
        <h3>Order Summary</h3>
        {cartItems.map((item, i) => (
          <div key={i}>
            {item.name} × {item.quantity} = ₹{item.price * item.quantity}
          </div>
        ))}
        <strong>Total: ₹{total}</strong>
      </div>
    </div>
  );
}
