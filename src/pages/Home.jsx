import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import './Home.css';

const categories = [
  { id: 1, name: 'Burger', icon: '🍔' },
  { id: 2, name: 'Pizza', icon: '🍕' },
  { id: 3, name: 'Sushi', icon: '🍣' },
  { id: 4, name: 'Desserts', icon: '🍰' },
  { id: 5, name: 'Drinks', icon: '🥤' },
  { id: 6, name: 'Healthy', icon: '🥗' },
];

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/restaurants')
      .then(res => res.json())
      .then(data => {
        setRestaurants(data.restaurants);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch restaurants:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero container animate-fade-in">
        <div className="hero-content">
          <h1 className="hero-title">
            Fastest <span className="text-primary">Delivery</span> & Easy Pickup
          </h1>
          <p className="hero-subtitle">
            Discover the best food and drinks in your city with fast delivery right to your door.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" style={{padding: '1rem 2rem', fontSize: '1.1rem'}}>Order Now</button>
            <button className="btn-secondary">Explore Menu</button>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="glow-circle"></div>
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" 
            alt="Hero Food" 
            className="hero-image"
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories container">
        <h2 className="section-title">Explore by Category</h2>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-card glass">
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Top Restaurants Section */}
      <section id="restaurants" className="top-restaurants container">
        <div className="flex justify-between items-center mb-6">
          <h2 className="section-title" style={{marginBottom: 0}}>Popular Now</h2>
          <a href="#all" className="text-primary hover-underline">View All →</a>
        </div>
        <div className="restaurants-grid">
          {loading ? (
             <p className="text-secondary w-full text-center py-8">Loading popular restaurants...</p>
          ) : (
            restaurants.map((restaurant) => (
               <FoodCard key={restaurant.id} {...restaurant} />
            ))
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section container" style={{marginTop: '4rem', marginBottom: '4rem'}}>
        <h2 className="section-title text-center">Get In Touch</h2>
        <div className="flex flex-col items-center mt-6">
          <div className="glass" style={{padding: '2rem', width: '100%', maxWidth: '600px', textAlign: 'center'}}>
            <h3 className="text-secondary mb-2" style={{fontWeight: 500}}>Customer Support & Inquiries</h3>
            <p className="mt-4" style={{fontSize: '1.2rem'}}>
              📞 <span className="text-primary font-bold">8658982640</span>
            </p>
            <p className="mt-2" style={{fontSize: '1.1rem'}}>
              ✉️ <a href="mailto:mohantyashutosh862@gmail.com" className="text-primary hover-underline">mohantyashutosh862@gmail.com</a>
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
