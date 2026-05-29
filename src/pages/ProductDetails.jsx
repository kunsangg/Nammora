import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Star, Clock, ShoppingCart, Heart, Share2, Package, Truck, Award } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Fetch current product
    fetch(`http://localhost:3001/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        
        // Fetch similar products (just getting all and filtering for now)
        return fetch('http://localhost:3001/api/products');
      })
      .then(res => res.json())
      .then(allProducts => {
        setSimilarProducts(allProducts.filter(p => p.id !== parseInt(id)).slice(0, 4));
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading product details...</div>;
  }

  if (!product) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Product not found.</div>;
  }

  return (
    <main className="animate-fade-in" style={{ paddingBottom: '60px' }}>
      <div className="container" style={{ marginTop: '32px' }}>
        
        {/* Breadcrumb */}
        <div style={{ marginBottom: '24px', color: 'var(--text-muted)' }}>
          <h2 style={{ fontSize: '24px', color: 'var(--text-main)', fontWeight: 700 }}>
            All category / <span style={{ color: 'var(--primary)' }}>{product.category}</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginBottom: '60px' }}>
          
          {/* Left: Images */}
          <div>
            <div style={{ background: '#f3f4f6', borderRadius: 'var(--radius-lg)', position: 'relative', overflow: 'hidden', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <span style={{ position: 'absolute', top: 20, left: 20, background: 'var(--primary)', color: 'white', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600 }}>
                Free Delivery
              </span>
              {product.images && product.images.length > 0 && (
                <img src={product.images[activeImage]} alt={product.name} style={{ width: '80%', height: '80%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
              )}
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(idx)}
                    style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', border: `2px solid ${activeImage === idx ? 'var(--primary)' : 'var(--border)'}`, overflow: 'hidden', padding: '4px' }}
                  >
                    <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div>
            <div className="flex items-center gap-2" style={{ color: 'var(--danger)', fontWeight: 600, marginBottom: '16px', background: '#fee2e2', padding: '8px 16px', borderRadius: '20px', display: 'inline-flex' }}>
              <Clock size={18} /> 270 : 13 : 10 : 32
            </div>
            
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>{product.store}</p>
            <h1 style={{ fontSize: '40px', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px' }}>
              {product.name}
            </h1>
            
            <div className="flex items-center gap-2" style={{ marginBottom: '24px' }}>
              <div className="flex" style={{ color: '#fbbf24' }}>
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>
              <span style={{ fontWeight: 600 }}>{product.rating} Rating</span>
              <span style={{ color: 'var(--text-muted)' }}>({product.reviews} reviews)</span>
            </div>

            <div style={{ fontSize: '48px', fontWeight: 800, marginBottom: '32px' }}>
              ₹{product.price}
            </div>

            <div style={{ background: '#fdf2f8', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: '#ffb3c7', padding: '4px 12px', borderRadius: '16px', fontWeight: 700 }}>Klarna.</div>
              <div style={{ color: 'var(--text-main)' }}>Split in 4 interest-free<br/>payments of ₹{(product.price/4).toFixed(2)}</div>
            </div>

            <div className="flex gap-4" style={{ marginBottom: '24px' }}>
              <button 
                className="btn btn-outline" 
                style={{ flex: 1, padding: '16px', fontSize: '18px' }}
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={20} style={{ marginRight: 8 }} /> Add to bucket
              </button>
              <button 
                className="btn btn-primary" 
                style={{ flex: 1, padding: '16px', fontSize: '18px', background: '#84cc16' }}
                onClick={() => addToCart(product)}
              >
                Buy now
              </button>
            </div>

            <div className="flex gap-6" style={{ marginBottom: '40px', color: 'var(--text-muted)', fontWeight: 500 }}>
              <button className="flex items-center gap-2 hover:text-main"><Heart size={20} /> ADD TO WISHLIST</button>
              <button className="flex items-center gap-2 hover:text-main"><Share2 size={20} /> Compare with other vendor</button>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
              <div style={{ marginBottom: '16px' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>SKU:</span> NAM-{product.id}
              </div>
              <div style={{ marginBottom: '32px' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Categories:</span> {product.category}, Nammora
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="flex items-start gap-4">
                  <div style={{ padding: '12px', background: '#f3f4f6', borderRadius: '50%' }}><Truck size={24} color="var(--primary)" /></div>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>Free Delivery</div>
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Apply To All Order Over ₹500</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div style={{ padding: '12px', background: '#f3f4f6', borderRadius: '50%' }}><Award size={24} color="var(--primary)" /></div>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>Great Daily Deal</div>
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Providing Quality Products</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Similar Products */}
        <section>
          <div className="flex justify-between items-center" style={{ background: 'var(--primary)', padding: '24px 48px', borderRadius: 'var(--radius-lg)', color: 'white', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 800 }}>SALE NOW ON</h2>
            <p style={{ fontSize: '18px', opacity: 0.9 }}>Local snacks, spices and more</p>
            <button className="btn" style={{ background: 'white', color: 'var(--primary)' }}>Shop Sale</button>
          </div>

          <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '24px' }}>Similar products</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {similarProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
};
