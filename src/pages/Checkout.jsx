import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, totalPrice, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', address: ''
  });

  // Close cart drawer if open
  React.useEffect(() => {
    setIsCartOpen(false);
  }, [setIsCartOpen]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: formData,
          items: cartItems,
          total: totalPrice + 40
        })
      });
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert("Failed to place order.");
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert("Network error. Is the Flask backend running?");
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="checkout-page container flex flex-col items-center justify-center animate-fade-in" style={{minHeight: '60vh'}}>
        <div className="success-icon">🎉</div>
        <h1 className="text-primary mt-4">Order Confirmed!</h1>
        <p className="text-secondary mt-2 text-center" style={{maxWidth: '400px'}}>
          Your delicious food is being prepared and will be with you shortly.
        </p>
        <button className="btn-primary mt-6" onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page container flex flex-col items-center justify-center animate-fade-in" style={{minHeight: '60vh'}}>
        <h2>Your cart is empty</h2>
        <button className="btn-primary mt-4" onClick={() => navigate('/menu')}>Browse Menu</button>
      </div>
    );
  }

  return (
    <div className="checkout-page container animate-fade-in">
      <h1 className="section-title mb-6">Checkout</h1>
      
      <div className="checkout-grid">
        <div className="checkout-form glass">
          <h3 className="mb-4">Delivery Details</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="form-group flex gap-4">
              <div className="flex-1">
                <label>Email</label>
                <input type="email" name="email" onChange={handleChange} required placeholder="john@example.com" />
              </div>
              <div className="flex-1">
                <label>Phone</label>
                <input type="tel" name="phone" onChange={handleChange} required placeholder="123-456-7890" />
              </div>
            </div>
            <div className="form-group">
              <label>Delivery Address</label>
              <input type="text" name="address" onChange={handleChange} required placeholder="123 Main St, Apt 4B" />
            </div>
            
            <h3 className="mt-6 mb-4">Payment Information</h3>
            <div className="form-group">
              <label>Card Number</label>
              <input type="text" required placeholder="0000 0000 0000 0000" />
            </div>
            <div className="form-group flex gap-4">
              <div className="flex-1">
                <label>Expiry Date</label>
                <input type="text" required placeholder="MM/YY" />
              </div>
              <div className="flex-1">
                <label>CVC</label>
                <input type="text" required placeholder="123" />
              </div>
            </div>
            
            <button type="submit" disabled={loading} className="btn-primary w-full mt-6" style={{padding: '1rem', fontSize: '1.1rem'}}>
              {loading ? 'Processing...' : `Pay ₹${ (totalPrice + 40).toFixed(2) }`}
            </button>
          </form>
        </div>

        <div className="checkout-summary glass">
          <h3 className="mb-4">Order Summary</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item mb-4 flex justify-between">
                <div>
                  <span className="font-semibold">{item.quantity}x</span> {item.title}
                </div>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="summary-totals border-top pt-4 mt-4">
            <div className="flex justify-between mb-2 text-secondary">
              <span>Subtotal</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2 text-secondary">
              <span>Delivery Fee</span>
              <span>₹40.00</span>
            </div>
            <div className="flex justify-between mt-4 text-primary" style={{fontSize: '1.25rem', fontWeight: 700}}>
              <span>Total</span>
              <span>₹{(totalPrice + 40).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
