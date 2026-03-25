import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const path = location.pathname;
  const { totalItems, setIsCartOpen } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="navbar glass">
      <div className="container flex justify-between items-center navbar-content">
        <div className="logo flex items-center gap-2">
          <span className="logo-icon" style={{fontSize: '2rem'}}>🍔</span>
          <Link to="/"><h2>Crave<span className="text-primary">Bite</span></h2></Link>
        </div>
        
        <nav className="nav-links flex gap-6">
          <Link to="/" className={`nav-link ${path === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/menu" className={`nav-link ${path === '/menu' ? 'active' : ''}`}>Menu</Link>
          <a href="/#restaurants" className="nav-link">Restaurants</a>
          <a href="/#contact" className="nav-link">Contact</a>
        </nav>

        <div className="nav-actions flex items-center gap-4">
          <div className="search-bar">
            <input type="text" placeholder="Search food..." className="search-input" />
          </div>
          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            🛒 {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
          
          {isAuthenticated ? (
            <div className="user-menu flex items-center gap-4">
              <span className="text-secondary" style={{fontWeight: 500}}>Hi, {user.name.split(' ')[0]}</span>
              <button 
                className="btn-primary" 
                onClick={logout} 
                style={{background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)'}}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login"><button className="btn-primary">Sign In</button></Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
