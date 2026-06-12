import { useState } from 'react'; 
import axios from 'axios'; 
import { useNavigate } from 'react-router-dom'; 

const Register = () => { 
    const [formData, setFormData] = useState({ username: '', email: '', password: '', isAdmin: false }); 
    const [message, setMessage] = useState(''); 
    const navigate = useNavigate(); 

    const handleSubmit = async (e) => { 
        e.preventDefault(); 
      setMessage('');
        try { 
            const res = await axios.post('http://localhost:5000/api/auth/register', formData); 
            setMessage(res.data.message); 
            setTimeout(() => navigate('/login'), 2000); 
        } catch (err) { 
          setMessage(err.response?.data?.message || "An error occurred"); 
        } 
    }; 
 
    return ( 
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'Arial' }}> 
      <h2>Create an Account</h2> 
      <form onSubmit={handleSubmit}> 
        <input type="text" placeholder="Username" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} required style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', boxSizing: 'border-box' }} /> 
        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', boxSizing: 'border-box' }} /> 
        <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', boxSizing: 'border-box' }} /> 
         
        <label style={{ display: 'block', marginBottom: '15px', fontWeight: 'bold' }}> 
            Account Type: 
          <select value={formData.isAdmin} onChange={(e) => setFormData({...formData, isAdmin: e.target.value === 'true'})} style={{ display: 'block', width: '100%', padding: '10px', marginTop: '5px' }}> 
            <option value="false">Regular Customer / User</option> 
            <option value="true">System Administrator (Admin)</option> 
          </select> 
        </label> 
 
        <button type="submit" style={{ width: '100%', padding: '12px', background: '#000', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Register</button> 
      </form> 
      {message && <p style={{ marginTop: '10px', color: message.includes('success') ? 'green' : 'blue', textAlign: 'center' }}>{message}</p>} 
    </div> 
  ); 
}; 
 
export default Register; 
            