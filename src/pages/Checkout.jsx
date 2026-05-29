import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CheckoutModal } from '../components/CheckoutModal';
import { Edit2, Minus, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Checkout = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { user, loading } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading || !user) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading checkout...</div>;

  const deliveryFee = cartTotal > 0 ? 50.0 : 0;
  const couponDiscount = cartTotal > 1000 ? -100.0 : 0;
  const taxes = cartTotal * 0.05;
  const finalTotal = cartTotal + deliveryFee + couponDiscount + taxes;

  return (
    <main className="animate-fade-in" style={{ padding: '40px 0 80px', background: 'var(--background)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          
          {/* Left Column */}
          <div>
            {/* Delivery Info */}
            <div className="card" style={{ padding: '32px', marginBottom: '24px' }}>
              <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 700 }}>Delivery information</h2>
                <button className="flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                  <Edit2 size={16} /> Edit
                </button>
              </div>
              
              <div className="flex gap-4">
                <div style={{ width: 48, height: 48, background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  🚚
                </div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>Delivery to {user.name}</div>
                  <div style={{ color: 'var(--text-muted)' }}>{user.email}</div>
                  <div style={{ color: 'var(--text-muted)' }}>123 Nammora Street, Indiranagar, Bangalore, 560038, India</div>
                </div>
              </div>
            </div>

            {/* Cart Items */}
            <div className="card" style={{ padding: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Review item by store</h2>
              
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  Your cart is empty.
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cartItems.map(item => (
                    <div key={item.id} style={{ paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
                      <div className="flex items-center gap-2" style={{ marginBottom: '16px' }}>
                        <div style={{ width: 32, height: 32, background: '#f3f4f6', borderRadius: '50%' }}></div>
                        <span style={{ fontWeight: 600 }}>{item.store}</span>
                      </div>
                      
                      <div className="flex gap-4 items-center">
                        <img src={item.images[0]} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontWeight: 600, fontSize: '16px', marginBottom: '4px' }}>{item.name}</h4>
                          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '8px' }}>{item.weight}</div>
                          <div style={{ fontWeight: 800, fontSize: '18px' }}>₹{item.price}</div>
                        </div>
                        
                        <div className="flex items-center gap-4" style={{ background: '#f3f4f6', padding: '8px 16px', borderRadius: 'var(--radius-xl)' }}>
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ color: 'var(--text-main)' }}>
                            <Minus size={16} />
                          </button>
                          <span style={{ fontWeight: 600, width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ color: 'var(--text-main)' }}>
                            <Plus size={16} />
                          </button>
                        </div>
                        
                        <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--danger)', padding: '8px' }}>
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div>
            <div className="card" style={{ padding: '32px', position: 'sticky', top: '100px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Order summary</h2>
              
              <div style={{ marginBottom: '24px' }}>
                <label className="flex items-center gap-3" style={{ padding: '16px', border: '1px solid var(--primary)', borderRadius: 'var(--radius-md)', marginBottom: '12px', background: '#f0fdf4' }}>
                  <input type="radio" name="payment" defaultChecked style={{ accentColor: 'var(--primary)', width: 20, height: 20 }} />
                  <span style={{ fontWeight: 600 }}>Online Payment</span>
                </label>
                <label className="flex items-center gap-3" style={{ padding: '16px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: '12px' }}>
                  <input type="radio" name="payment" style={{ accentColor: 'var(--primary)', width: 20, height: 20 }} />
                  <span style={{ fontWeight: 600 }}>Cash on delivery</span>
                </label>
              </div>

              <div className="flex gap-2" style={{ marginBottom: '32px' }}>
                <input type="text" placeholder="Add Promo" style={{ flex: 1, padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', outline: 'none' }} />
                <button className="btn btn-primary" style={{ padding: '12px 24px' }}>Apply</button>
              </div>

              <div className="flex flex-col gap-3" style={{ marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '24px' }}>
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Delivery fee</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
                {couponDiscount < 0 && (
                  <div className="flex justify-between" style={{ color: 'var(--success)' }}>
                    <span>Coupon Discount</span>
                    <span>-₹{Math.abs(couponDiscount).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between" style={{ color: 'var(--text-muted)' }}>
                  <span>Taxes</span>
                  <span>₹{taxes.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center" style={{ marginBottom: '32px' }}>
                <span style={{ fontSize: '18px', fontWeight: 600 }}>Total</span>
                <span style={{ fontSize: '24px', fontWeight: 800 }}>₹{finalTotal.toFixed(2)}</span>
              </div>

              <button 
                className="btn btn-outline" 
                style={{ width: '100%', marginBottom: '12px', padding: '16px', fontSize: '16px' }}
                onClick={() => cartItems.length > 0 && setIsModalOpen(true)}
                disabled={cartItems.length === 0}
              >
                Continue with <span style={{ background: '#ffb3c7', padding: '2px 8px', borderRadius: '12px', marginLeft: '8px', fontWeight: 700 }}>Klarna.</span>
              </button>
              
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '16px', fontSize: '16px', background: '#84cc16' }}
                onClick={() => cartItems.length > 0 && setIsModalOpen(true)}
                disabled={cartItems.length === 0}
              >
                Confirm order
              </button>
            </div>
          </div>

        </div>
      </div>

      <CheckoutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} totalAmount={finalTotal} />
    </main>
  );
};
