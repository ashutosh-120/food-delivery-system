import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartDrawer.css';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay animate-fade-in" onClick={() => setIsCartOpen(false)}></div>
      <div className="cart-drawer glass">
        <div className="cart-header border-bottom">
          <h2 className="text-primary" style={{margin: 0}}>Your Cart</h2>
          <button className="btn-close" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>
        
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <span style={{fontSize: '3rem'}}>🛒</span>
              <p className="text-secondary mt-4">Your cart is empty.</p>
            </div>
          ) : (
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item border-bottom">
                  <div className="cart-item-info">
                    <h4 style={{margin: 0}}>{item.title}</h4>
                    <span className="text-secondary" style={{fontSize: '0.875rem'}}>₹{item.price.toFixed(2)}</span>
                  </div>
                  <div className="cart-item-actions">
                    <div className="qty-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button className="btn-remove" onClick={() => removeFromCart(item.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer border-top">
            <div className="flex justify-between items-center mb-6">
              <span style={{fontSize: '1.25rem'}}>Total:</span>
              <span className="text-primary" style={{fontSize: '1.5rem', fontWeight: 700}}>₹{totalPrice.toFixed(2)}</span>
            </div>
            <button 
              className="btn-primary w-full" 
              style={{padding: '1rem', fontSize: '1.1rem'}}
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
            >
              Checkout Now
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
