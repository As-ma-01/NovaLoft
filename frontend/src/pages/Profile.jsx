// frontend/src/pages/Profile.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  
  // Clean parsing fallback loop matching your data layer logic safely
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px', color: '#707070', fontSize: '0.9rem', letterSpacing: '1px' }}>
        No user profile data found. Please log in.
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '440px', margin: '60px auto', padding: '20px' }}>
      
      {/* Sleek, Minimalist Top Utility Link Block */}
      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '30px' }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{
            background: 'none',
            border: 'none',
            color: '#707070',
            fontSize: '0.8rem',
            fontWeight: '400',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            transition: 'color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#1A1A1A'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#707070'}
        >
          &larr; Back
        </button>
      </div>

      {/* Profile Container Card */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E5E5', // Thin minimalist frame lines
        padding: '40px 35px',
        borderRadius: '0px', // Crisp square formatting
        textAlign: 'center'
      }}>
        <h2 style={{ 
          fontSize: '1.6rem', 
          fontWeight: '300', 
          letterSpacing: '3px', 
          color: '#1A1A1A',
          margin: '0 0 40px 0',
          textTransform: 'uppercase'
        }}>
          Account Profile
        </h2>

        {/* Informational Parameter Rows */}
        <div style={{ textAlign: 'left', marginBottom: '40px' }}>
          {[
            { label: 'Username', value: user.username },
            { label: 'Email Address', value: user.email },
            { label: 'Account Tier', value: user.isAdmin ? 'System Administrator' : 'Regular Customer' }
          ].map((row, idx) => (
            <div key={idx} style={{ 
              marginBottom: '20px', 
              borderBottom: idx !== 2 ? '1px solid #F5F5F5' : 'none',
              paddingBottom: '12px'
            }}>
              <span style={{ 
                display: 'block', 
                fontSize: '0.7rem', 
                color: '#909090', 
                textTransform: 'uppercase', 
                letterSpacing: '1.5px',
                marginBottom: '4px'
              }}>
                {row.label}
              </span>
              <span style={{ 
                fontSize: '0.95rem', 
                color: '#1A1A1A',
                fontWeight: '400',
                letterSpacing: '0.3px'
              }}>
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Flat Minimalist Action Button */}
        <button 
          onClick={handleLogout} 
          style={{
            width: '100%',
            background: '#1A1A1A',
            color: '#FFFFFF',
            padding: '12px',
            border: 'none',
            borderRadius: '0px',
            fontSize: '0.8rem',
            fontWeight: '500',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'opacity 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          Sign Out
        </button>
      </div>

    </div>
  );
};

export default Profile;
