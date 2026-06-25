import { useState } from 'react'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' }); 
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => { 
        e.preventDefault();
        setError('');
        try { 
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token); 
            localStorage.setItem('user', JSON.stringify(res.data.user));
            
            // DISPATCH TRANSITION EVENT RIGHT HERE
            window.dispatchEvent(new Event('auth-login-success'));

            setSuccess(true);
            setTimeout(() => navigate('/'), 1500);
        } catch (err) { 
            setError(err.response?.data?.message || "Unable to reach the server. Please try again."); 
        } 
    };

    return ( 
         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}> 
            <div style={{ width: '100%', maxWidth: '400px' }}>
                <button onClick={() => navigate('/')} style={{marginBottom: '20px', padding: '8px 16px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '13px'}}>← Back</button>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Login to Nova Loft</h2> 
                <form onSubmit={handleLogin}>
                    <input type="email" placeholder="Email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})} required 
                        style={{display:'block', width:'100%', marginBottom:'10px', padding:'8px', boxSizing: 'border-box'}} />
                    <input type="password" placeholder="Password" 
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})} required 
                        style={{display:'block', width:'100%', marginBottom:'10px', padding:'8px', boxSizing: 'border-box'}} />
                    <button type="submit" style={{width: '100%', padding:'10px', background: '#000', color:'#fff'}}>Login</button> 
                </form> 
                {success && <p style={{marginTop: '10px', color:'green', textAlign: 'center', fontWeight: 'bold'}}>Login Successful! Redirecting...</p>} 
                {error && <p style={{marginTop: '10px', color:'red', textAlign: 'center'}}>{error}</p>} 
            </div>
        </div> 
    ); 
}; 

export default Login;



            
