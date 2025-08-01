import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Customer Care</h4>
          <p>Email: support@ugaoo.com</p>
          <p>Phone: +91 9129912991</p>
        </div>

        <div className="footer-col">
          <h4>Offers & Info</h4>
          <p>Coupons</p>
          <p>Rewards Club</p>
        </div>

        <div className="footer-col">
          <h4>Subscribe to Newsletter</h4>
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div>

      <p className="copyright">
        © 2025 Ugaoo. All rights reserved.
      </p>
    </footer>
  );
}
