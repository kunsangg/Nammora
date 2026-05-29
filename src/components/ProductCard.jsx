import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '20px' }}>
      <Link to={`/product/${product.id}`} style={{ flex: 1 }}>
        <div style={{ position: 'relative', height: '200px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <img 
            src={product.images[0]} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply' }} 
          />
        </div>
        
        <div style={{ marginBottom: '8px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px', color: 'var(--text-main)' }}>
            {product.name}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            ({product.store})
          </p>
        </div>
        
        <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>
          {product.weight}
        </div>
      </Link>
      
      <div className="flex items-center justify-between" style={{ marginTop: 'auto' }}>
        <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)' }}>
          ₹{product.price}
          <span style={{ fontSize: '14px', color: 'var(--text-muted)', verticalAlign: 'super', textDecoration: 'line-through', marginLeft: '4px' }}>
            {product.originalPrice}
          </span>
        </div>
        
        <button 
          onClick={(e) => { e.preventDefault(); addToCart(product); }}
          style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', transition: 'all 0.2s', background: 'white' }}
          onMouseOver={(e) => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'var(--primary)' }}
          onMouseOut={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--text-main)'; e.currentTarget.style.borderColor = 'var(--border)' }}
        >
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
};
