import { useState } from 'react'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Cart from './pages/Cart';

function App() {
  const navBtnStyle = {
    marginRight: 12,
    padding: '8px 16px',
    backgroundColor: '#c9a876',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    display: 'inline-block',
    fontSize: '14px'
  }
  return (
    <Router>
      <nav style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', backgroundColor: '#f5f5f5' }}>
        <Link to="/" style={navBtnStyle}>Home</Link>
        <Link to="/login" style={navBtnStyle}>Login</Link>
        <Link to="/register" style={navBtnStyle}>Register</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
