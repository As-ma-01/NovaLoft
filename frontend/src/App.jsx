import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Page Component Imports
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

// Custom Route Protection Imports
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  // Retaining your beautiful existing navigation button styling
  const navBtnStyle = {
    marginRight: 12,
    padding: '8px 16px',
    backgroundColor: '#c9a876',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    display: 'inline-block',
    fontSize: '14px'
  };

  return (
    <Router>
      {/* Header section combining structural setup with your specific design aesthetics */}
      <header style={{ 
        padding: '15px 20px', 
        borderBottom: '1px solid #ddd', 
        backgroundColor: '#f5f5f5',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.4rem' }}>
          <Link to="/" style={{ color: '#000', textDecoration: 'none', fontWeight: 'bold' }}>
            Providence Clothing
          </Link>
        </h1>
        
        <nav style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={navBtnStyle}>Home</Link>
          <Link to="/products" style={navBtnStyle}>Catalog</Link>
          <Link to="/cart" style={navBtnStyle}>Cart</Link>
          <Link to="/login" style={navBtnStyle}>Login</Link>
          <Link to="/register" style={navBtnStyle}>Register</Link>
          <Link to="/profile" style={navBtnStyle}>Profile</Link>
          <Link to="/admin" style={{ ...navBtnStyle, backgroundColor: 'orange', fontWeight: 'bold' }}>
            Admin Panel
          </Link>
        </nav>
      </header>

      {/* Main Viewport Container */}
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        <Routes>
          {/* Publicly Accessible Marketplace Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />
          
          {/* Authenticated User Route Profile */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Administrative Control Dashboard Route */}
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>

      {/* System Footer Node */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '20px', 
        borderTop: '1px solid #eee', 
        backgroundColor: '#fcfcfc', 
        fontSize: '0.9rem', 
        color: '#666' 
      }}>
        &copy; 2026 Providence Kozhikode E-commerce Blueprint Project Assignment Phase. All Rights Reserved.
      </footer>
    </Router>
  );
}

export default App;
