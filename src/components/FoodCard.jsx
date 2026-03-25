import React from 'react';
import { useCart } from '../context/CartContext';
import './FoodCard.css';

const FoodCard = ({ id, image, title, category, rating, price, deliveryTime, phone, address }) => {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({ id, image, title, price });
  };

  return (
    <div className="food-card glass">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
        <div className="delivery-badge">{deliveryTime}</div>
      </div>
      <div className="card-content">
        <div className="flex justify-between items-center mb-2">
          <h3 className="card-title">{title}</h3>
          <span className="card-rating">⭐ {rating}</span>
        </div>
        <p className="card-category">{category}</p>
        
        {phone && address && (
          <div className="contact-info" style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.75rem'}}>
            <div style={{marginBottom: '0.25rem'}}>📞 {phone}</div>
            <div>📍 {address}</div>
          </div>
        )}

        <div className="flex justify-between items-center mt-4">
          <span className="card-price">₹{price.toFixed(2)}</span>
          <button className="btn-add" onClick={handleAdd}>+</button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
