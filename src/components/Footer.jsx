import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'white', borderTop: '1px solid var(--border)', padding: '60px 0 24px', marginTop: '60px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '40px', marginBottom: '40px' }}>
        
        {/* Logo & Description */}
        <div style={{ gridColumn: 'span 2' }}>
          <Link to="/" className="logo" style={{ color: 'var(--primary)', marginBottom: '16px', display: 'inline-flex' }}>
            <span style={{ color: 'var(--secondary)' }}>✿</span> Nammora
          </Link>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '300px' }}>
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.
          </p>
          
          <div>
            <h5 style={{ fontWeight: 700, marginBottom: '12px' }}>Accepted Payments</h5>
            <div className="flex gap-2">
              <div style={{ width: 40, height: 24, background: '#f3f4f6', borderRadius: '4px' }}></div>
              <div style={{ width: 40, height: 24, background: '#f3f4f6', borderRadius: '4px' }}></div>
              <div style={{ width: 40, height: 24, background: '#f3f4f6', borderRadius: '4px' }}></div>
              <div style={{ width: 40, height: 24, background: '#f3f4f6', borderRadius: '4px' }}></div>
            </div>
          </div>
        </div>

        {/* Links */}
        <div>
          <h5 style={{ fontWeight: 700, marginBottom: '20px', fontSize: '18px' }}>Department</h5>
          <ul className="flex flex-col gap-3" style={{ color: 'var(--text-muted)' }}>
            <li>Fashion</li>
            <li>Education Product</li>
            <li>Frozen Food</li>
            <li>Beverages</li>
            <li>Organic Grocery</li>
          </ul>
        </div>
        
        <div>
          <h5 style={{ fontWeight: 700, marginBottom: '20px', fontSize: '18px' }}>About us</h5>
          <ul className="flex flex-col gap-3" style={{ color: 'var(--text-muted)' }}>
            <li>About Nammora</li>
            <li>Careers</li>
            <li>News & Blog</li>
            <li>Help</li>
            <li>Press Center</li>
          </ul>
        </div>

        <div>
          <h5 style={{ fontWeight: 700, marginBottom: '20px', fontSize: '18px' }}>Services</h5>
          <ul className="flex flex-col gap-3" style={{ color: 'var(--text-muted)' }}>
            <li>Gift Card</li>
            <li>Mobile App</li>
            <li>Shipping & Delivery</li>
            <li>Order Pickup</li>
          </ul>
        </div>
      </div>
      
      <div className="container" style={{ borderTop: '1px solid var(--border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '14px' }}>
        <div className="flex gap-6">
          <span>Become Seller</span>
          <span>Gift Cards</span>
          <span>Help Center</span>
        </div>
        <div className="flex gap-6">
          <span>Terms of Use</span>
          <span>Privacy Policy</span>
          <span>All Right reserved by Nammora | 2026</span>
        </div>
      </div>
    </footer>
  );
};
