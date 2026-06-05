import React from 'react'
import './Home.css'
import { useNavigate, Link } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }
  return (
    <>
      <section className="home-hero">
        <div className="home-container">
          <div className="home-content" style={{ textAlign: 'center' }}>
            <h1>Welcome to Nova Loft</h1>
            <p className="lead">Discover curated styles, quality fabrics, and effortless looks — designed for confidence every day.</p>
            {user ? (
              <div>
                <p>Signed in as <strong>{user.username}</strong></p>
                <div className="cta-row">
                  <Link to="/profile" className="btn btn-outline">View Profile</Link>
                  <button onClick={handleLogout} className="btn btn-outline" style={{ background: '#ffffe0', color: '#333', textDecoration: 'none', border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '3px', fontSize: '13px', fontWeight: 'normal' }}>Logout</button>
                </div>
              </div>
            ) : (
              <div className="cta-row">
                <Link to="/register" className="btn btn-primary">Create Account</Link>
                <Link to="/login" className="btn btn-outline">Sign In</Link>
              </div>
            )}
          </div>

          <div className="hero-card" aria-hidden>
            <div className="decor-circle" />
            <div style={{ textAlign: 'center', marginTop: 6 }}>
              <strong>New Arrival</strong>
              <div style={{ color: '#6b7280', fontSize: 13 }}>Summer Edit — Limited pieces</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <h4>Free Shipping</h4>
          <p>Orders over $50 ship free across the country.</p>
        </div>
        <div className="feature">
          <h4>Easy Returns</h4>
          <p>30-day hassle-free returns on all purchases.</p>
        </div>
        <div className="feature">
          <h4>Secure Payments</h4>
          <p>Your payments are encrypted and secured.</p>
        </div>
      </section>
    </>
  )
}

export default Home
