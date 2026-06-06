import React from 'react'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  if (!user) return <p style={{ padding: 20 }}>No user data found.</p>

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate('/')} style={{marginBottom: '20px', padding: '8px 16px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '13px'}}>← Back</button>
      <h2>Profile</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Admin:</strong> {user.isAdmin ? 'Yes' : 'No'}</p>
      <button onClick={handleLogout} style={{ marginTop: 12, padding: '8px 12px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>Logout</button>
    </div>
  )
}

export default Profile
