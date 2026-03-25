import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import './Menu.css';

const categories = ['All', 'Burger', 'Pizza', 'Sushi', 'Desserts', 'Drinks', 'Healthy'];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/menu?category=${encodeURIComponent(activeCategory)}`)
      .then(res => res.json())
      .then(data => {
        setFoodItems(data.items);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch menu:", err);
        setLoading(false);
      });
  }, [activeCategory]);

  return (
    <div className="menu-page container animate-fade-in">
      <div className="menu-header">
        <h1 className="section-title">Our <span className="text-primary">Menu</span></h1>
        <p className="text-secondary">Discover delicious dishes crafted with passion.</p>
      </div>

      <div className="category-filter">
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="restaurants-grid">
        {loading ? (
          <p className="text-secondary w-full text-center py-8">Loading menu items...</p>
        ) : foodItems.length === 0 ? (
          <div className="no-items">
            <p>No items found for {activeCategory}.</p>
          </div>
        ) : (
          foodItems.map(item => (
            <FoodCard key={item.id} {...item} />
          ))
        )}
      </div>
    </div>
  );
};

export default Menu;
