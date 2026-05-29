import React, { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ChevronDown, Filter } from 'lucide-react';

export const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All Categories');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });
  }, []);

  const filteredProducts = activeCategory === 'All Categories' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  if (loading) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading products...</div>;
  }

  return (
    <main className="animate-fade-in" style={{ paddingBottom: '40px' }}>
      <div className="container">
        
        {/* Hero Banner */}
        <section style={{ margin: '32px 0', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'relative', background: '#3b2f2f' }}>
          <div style={{ padding: '60px 48px', color: 'white', maxWidth: '50%' }}>
            <h1 style={{ fontSize: '48px', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>
              GET 10% CASHBACK<br/>ON SHOPPING ₹1500
            </h1>
            <p style={{ opacity: 0.8, marginBottom: '32px', fontSize: '18px' }}>
              Shopping is a bit of a relaxing hobby for me, which is sometimes troubling for the bank balance.
            </p>
            <button className="btn btn-secondary" style={{ padding: '12px 32px', fontSize: '16px' }}>
              Learn More
            </button>
          </div>
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%' }}>
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
              alt="Grocery banner" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #3b2f2f, transparent)' }}></div>
          </div>
        </section>

        {/* Filters */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '24px' }}>Nammora / {activeCategory}</h2>
          
          <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '16px' }}>
            <div className="flex gap-4" style={{ overflowX: 'auto', paddingBottom: '8px' }}>
              <button 
                className={`btn ${activeCategory === 'All Categories' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveCategory('All Categories')}
              >
                All Categories <ChevronDown size={16} style={{ marginLeft: 8 }} />
              </button>
              
              {['Price', 'Review', 'Color', 'Material', 'Offer'].map(filter => (
                <button key={filter} className="btn btn-outline" style={{ color: 'var(--text-muted)' }}>
                  {filter} <ChevronDown size={16} style={{ marginLeft: 8 }} />
                </button>
              ))}
              
              <button className="btn btn-outline" style={{ color: 'var(--text-main)', fontWeight: 600 }}>
                <Filter size={16} style={{ marginRight: 8 }} /> All Filters 3
              </button>
            </div>
            
            <button className="btn btn-outline">
              Sort by <ChevronDown size={16} style={{ marginLeft: 8 }} />
            </button>
          </div>
        </section>

        {/* Product Grid */}
        <section>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
        
      </div>
    </main>
  );
};
