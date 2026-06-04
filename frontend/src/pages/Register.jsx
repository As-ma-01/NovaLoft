import { useState } from 'react'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' }); 
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => { 
        e.preventDefault();
        try { 
            const res = await axios.post('http://localhost:5000/api/auth/register', formData); 
            setMessage(res.data.message);
            navigate('/login');
            } catch (err) { 
            setMessage(err.response?.data?.message || "An error occurred"); 
        } 
    };
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}> 
            <div style={{ width: '100%', maxWidth: '400px', border: '1px solid #ccc', padding: '20px' }}>
                <button onClick={() => navigate('/')} style={{marginBottom: '20px', padding: '8px 16px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '13px'}}>← Back</button>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Create an Account</h2> 
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Username" 
                        onChange={(e) => setFormData({...formData, username: e.target.value})} required 
                        style={{display:'block', width:'100%', marginBottom:'10px', padding:'8px', boxSizing: 'border-box'}} />
                    <input type="email" placeholder="Email" 
                        onChange={(e) => setFormData({...formData, email: e.target.value})} required 
                        style={{display:'block', width:'100%', marginBottom:'10px', padding:'8px', boxSizing: 'border-box'}} />
                    <input type="password" placeholder="Password" 
                        onChange={(e) => setFormData({...formData, password: e.target.value})} required 
                        style={{display:'block', width:'100%', marginBottom:'10px', padding:'8px', boxSizing: 'border-box'}} />
                    <button type="submit" style={{width: '100%', padding:'10px', background: '#000', color:'#fff'}}>Register</button> 
                </form>
                {message && <p style={{marginTop: '10px', color: 'blue', textAlign: 'center'}}>{message}</p>} 
            </div>
        </div> 
    ); 
}; 

export default Register;
            