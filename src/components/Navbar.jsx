import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3001/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowDropdown(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 3);

  return (
    <header className="header animate-fade-in">
      <div className="container header-content">
        
        {/* Left: Logo & Menu */}
        <div className="flex items-center gap-4">
          <button style={{ color: 'white' }}>
            <Menu size={28} />
          </button>
          <Link to="/" className="logo">
            <span style={{ color: 'var(--secondary)' }}>✿</span> Nammora
          </Link>
        </div>

        {/* Middle: Search */}
        <div className="search-bar">
          <form onSubmit={handleSearch}>
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search for items, categories or stores"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            />
          </form>

          {/* Search Dropdown */}
          {showDropdown && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '12px',
              backgroundColor: 'white',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              padding: '24px',
              color: 'var(--text-main)',
              zIndex: 100
            }}>
              {searchQuery ? (
                <div>
                  <h4 style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>Suggestions</h4>
                  {filteredProducts.length > 0 ? (
                    <div className="flex flex-col gap-3">
                      {filteredProducts.map(p => (
                        <Link 
                          key={p.id} 
                          to={`/product/${p.id}`}
                          className="flex items-center gap-4"
                          style={{ padding: '8px', borderRadius: 'var(--radius-md)', transition: 'background 0.2s' }}
                          onMouseOver={(e) => e.currentTarget.style.background = 'var(--background)'}
                          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <img src={p.images && p.images[0]} alt={p.name} style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                          <div>
                            <div style={{ fontWeight: 600 }}>{p.name}</div>
                            <div style={{ fontSize: '14px', color: 'var(--primary)' }}>₹{p.price}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: 'var(--text-muted)' }}>No products found.</p>
                  )}
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                  <div>
                    <h4 style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>Recommended searches</h4>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <div style={{ width: 40, height: 40, background: '#f3f4f6', borderRadius: 'var(--radius-sm)' }}></div>
                        <div>
                          <div style={{ fontWeight: 600 }}>Filter Coffee</div>
                          <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>₹350</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>Popular search</h4>
                    <div className="flex flex-col gap-3">
                      <div style={{ padding: '8px 12px', background: '#f3f4f6', borderRadius: 'var(--radius-md)', display: 'inline-block', width: 'fit-content' }}>
                        Organic Spices
                      </div>
                      <div style={{ padding: '8px 12px', background: '#f3f4f6', borderRadius: 'var(--radius-md)', display: 'inline-block', width: 'fit-content' }}>
                        Home Decor
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="header-actions">
          <div className="flex items-center gap-2" style={{ fontSize: '14px', fontWeight: 500 }}>
            <span style={{ color: 'var(--secondary)' }}>✦</span> Order now and get it within <strong style={{ color: 'var(--secondary)' }}>15 mins</strong>
          </div>
          
          <Link to="/checkout" className="cart-btn">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>
          
          {user ? (
            <div className="flex items-center gap-3">
              <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--secondary)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button onClick={logout} style={{ color: 'white', opacity: 0.8 }} title="Logout">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', padding: '8px 16px' }}>
              Login
            </Link>
          )}
        </div>

      </div>
    </header>
  );
};
