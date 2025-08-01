import React from 'react';
import { useCart } from '../contexts/CartContext';
import './Header.css';

export default function Header({ onCartClick }) {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="navbar">
      <div className="logo">Ugaoo</div>
      <nav>
        <ul>
          <li>Plants</li>
          <li>Seeds</li>
          <li>Pots</li>
          <li>Care</li>
          <li>Offers</li>
        </ul>
      </nav>

      <div className="cart-icon" onClick={onCartClick}>
        🛒
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </header>
  );
}
