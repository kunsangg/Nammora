import React, { useState, useEffect } from 'react';
import { Lock, CheckCircle, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const CheckoutModal = ({ isOpen, onClose, totalAmount }) => {
  const [step, setStep] = useState(1); // 1: Loading, 2: Payment Details, 3: Success, 4: Error
  const [errorMsg, setErrorMsg] = useState('');
  const { cartItems, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && step === 1) {
      if (!user) {
        // User not logged in, should not reach here if protected, but just in case
        setErrorMsg('Please log in to complete your order.');
        setStep(4);
        return;
      }

      const timer = setTimeout(() => {
        setStep(2);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, step, user]);

  if (!isOpen) return null;

  const handleConfirmPay = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          cartItems,
          totalAmount
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to place order');

      setStep(3);
      setTimeout(() => {
        clearCart();
      }, 1000);
    } catch (err) {
      setErrorMsg(err.message);
      setStep(4);
    }
  };

  const handleContinueShopping = () => {
    onClose();
    navigate('/');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ position: 'relative' }}>
        
        {step === 1 && (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <Lock size={48} color="var(--primary)" style={{ margin: '0 auto 24px', opacity: 0.8 }} />
            <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Securely logging you in..</h2>
            <p style={{ color: 'var(--text-muted)' }}>Preparing your payment via Klarna.</p>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '32px' }}>
              <div style={{ background: '#ffb3c7', padding: '4px 12px', borderRadius: '16px', fontWeight: 700, fontSize: '18px' }}>
                Klarna.
              </div>
              <div style={{ fontSize: '24px', fontWeight: 700 }}>
                ₹{totalAmount.toFixed(2)}
              </div>
            </div>

            <div className="flex flex-col gap-4" style={{ marginBottom: '32px' }}>
              <div className="flex gap-4 p-4" style={{ background: '#f3f4f6', borderRadius: 'var(--radius-md)', padding: '16px' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 800 }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Delivery to {user?.name}</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>123 Nammora Street, Indiranagar, Bangalore</div>
                </div>
              </div>
              
              <div style={{ border: '1px solid var(--primary)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
                  <div style={{ fontWeight: 600 }}>Split in 4 installments</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>₹{(totalAmount / 4).toFixed(2)} / Month</div>
                </div>
                
                <div className="flex justify-between items-center" style={{ background: '#f3f4f6', padding: '12px 16px', borderRadius: 'var(--radius-sm)' }}>
                  <div className="flex items-center gap-3">
                    <CreditCard size={20} />
                    <span>**** 2345</span>
                  </div>
                  <button style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '14px' }}>Change</button>
                </div>
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '16px', fontSize: '18px' }}
              onClick={handleConfirmPay}
            >
              Confirm to Pay
            </button>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <CheckCircle size={64} color="var(--success)" style={{ margin: '0 auto 24px' }} />
            <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '12px' }}>Order Confirmed</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
              We have received your order. You'll get a confirmation email at {user?.email}
            </p>
            
            <div className="flex flex-col gap-3">
              <button className="btn btn-outline" style={{ width: '100%', padding: '12px' }}>
                View order details
              </button>
              <button className="btn btn-primary" style={{ width: '100%', padding: '12px', background: 'var(--success)' }} onClick={handleContinueShopping}>
                Continue shopping
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '12px', color: 'var(--danger)' }}>Order Failed</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
              {errorMsg}
            </p>
            <button className="btn btn-outline" style={{ width: '100%', padding: '12px' }} onClick={onClose}>
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
