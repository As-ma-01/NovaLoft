// frontend/src/App.jsx
import React from 'react'; 
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; 
import { Home as HomeIcon, ShoppingBag, ShoppingCart, Heart, User, ShieldCheck, LogOut } from 'lucide-react'; 
import './App.css';  

// Context Providers
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Page Imports 
import Home from './pages/Home'; 
import ProductListing from './pages/ProductListing'; 
import ProductDetail from './pages/ProductDetail'; 
import Cart from './pages/Cart'; 
import Checkout from './pages/Checkout'; 
import Login from './pages/Login'; 
import Register from './pages/Register'; 
import Profile from './pages/Profile'; 
import AdminDashboard from './pages/AdminDashboard'; 
import ProtectedRoute from './components/ProtectedRoute'; 
import Wishlist from "./pages/Wishlist.jsx";
import Collections from "./pages/Collections.jsx";


function App() {   
  const token = localStorage.getItem('token');   
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;    
  
  const handleLogout = () => {     
    localStorage.removeItem('token');     
    localStorage.removeItem('user');     
    window.location.href = '/login';   
  };    

  return (     
    <CartProvider>
      <WishlistProvider>
        <Router>     
          {/* 1. SYMBOLIC NAV BAR WITH LOGO */}      
          <header style={{ padding: '15px 30px', borderBottom: '1px solid #ddd', backgroundColor: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 }}>         
            <h1 style={{ margin: 0, fontSize: '1.6rem', letterSpacing: '2px', fontWeight: '900' }}>           
              <Link to="/" style={{ color: '#000', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>             
                <span style={{ background: '#000', color: '#fff', padding: '2px 8px', borderRadius: '4px' }}>N</span> 
                  NOVA LOFT           
              </Link>         
            </h1>          
            
            <nav style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>           
              <Link to="/" title="Home" style={{ color: '#333' }}><HomeIcon size={22} /></Link>           
              <Link to="/products" title="Catalog" style={{ color: '#333' }}><ShoppingBag size={22} /></Link>           
              <Link to="/cart" title="Shopping Cart" style={{ color: '#333', position: 'relative' }}><ShoppingCart size={22} /></Link>                      
              
              {/* Allowed access to the wishlist icon smoothly so local storage data syncs without a token barrier */}
              <Link to="/wishlist" title="My Wishlist" style={{ color: '#333' }}><Heart size={22} /></Link>                      
              
              {token && user?.isAdmin && (             
                <Link to="/admin" title="Admin Dashboard" style={{ color: 'orange' }}><ShieldCheck size={22} /></Link>           
              )}            
              
              {/* DYNAMIC USER IDENTITY STATUS NODE */}           
              {token && user ? (             
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '1px solid #ccc', paddingLeft: '15px' }}>               
                  <Link to="/profile" title="View Profile" style={{ color: '#333', display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 'bold' }}>                 
                    <User size={20} />                 
                    <span>Hi, {user.username}</span>               
                  </Link>               
                  <button onClick={handleLogout} title="Sign Out" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'red', padding: 0 }}><LogOut size={20} /></button>             
                </div>           
              ) : (             
                <div style={{ display: 'flex', gap: '15px', fontSize: '0.9rem' }}>               
                  <Link to="/login" style={{ color: '#000', textDecoration: 'none', fontWeight: 'bold', border: '1px solid #000', padding: '6px 14px', borderRadius: '4px' }}>Login</Link>               
                  <Link to="/register" style={{ color: '#fff', background: '#000', textDecoration: 'none', fontWeight: 'bold', padding: '6px 14px', borderRadius: '4px' }}>Sign Up</Link>             
                </div>           
              )}         
            </nav>       
          </header>        
          
          {/* VIEWPORT CONTROLLER CONTENT AREA */}       
          <main style={{ minHeight: '75vh', padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>         
            <Routes>           
              <Route path="/" element={<Home />} />           
              <Route path="/products" element={<ProductListing />} />           
              <Route path="/products/:id" element={<ProductDetail />} />           
              <Route path="/cart" element={<Cart />} />           
              <Route path="/login" element={<Login />} />           
              <Route path="/register" element={<Register />} />           
              <Route path="/checkout" element={<Checkout />} />           
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />           
              
              {/* SECURED: Routed the comprehensive admin dashboard with an admin protection rule flag */}
              <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />  
              
              <Route path="/wishlist" element={<Wishlist />} />       
              <Route path="/collections" element={<Collections />} />       
            </Routes>      
          </main>        
          
          {/* 2. MINIMALISTIC PROFESSIONAL ABOUT US FOOTER */}       
          <footer style={{ borderTop: '1px solid #eee', backgroundColor: '#f9f9f9', padding: '40px 20px', fontSize: '0.9rem', color: '#555', marginTop: '5px' }}>         
            <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', textAlign: 'left' }}>           
              <div>             
                <h4 style={{ color: '#000', marginBottom: '15px', fontSize: '1.1rem' }}>About Nova Loft</h4>             
                <p style={{ lineHeight: '1.6', color: '#666' }}>Nova Loft is a contemporary luxury e-commerce ecosystem bringing you clean, minimalistic aesthetics across highly curated multi-generational collections. Designed for optimal device compatibility.</p>           
              </div>           
              <div>             
                <h4 style={{ color: '#000', marginBottom: '15px', fontSize: '1.1rem' }}>Our Pillars</h4>             
                <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>               
                  <li>• Secure cloud credential isolation algorithms.</li>              
                  <li>• Sustainable material pipeline tracing modules.</li>               
                  <li>• Unified parallel Git development infrastructure.</li>               
                </ul>           
              </div>           
              <div>             
                <h4 style={{ color: '#000', marginBottom: '15px', fontSize: '1.1rem' }}>Corporate Helpdesk</h4>             
                <p style={{ lineHeight: '1.6', color: '#666' }}>Have questions about sizing arrays, wishlist sync flags, or payment pipeline authorizations? Reach out 24/7 at support@novaloft-cloud-cluster.net.</p>           
              </div>         
            </div>        
            <div style={{ borderTop: '1px solid #e2e2e2', marginTop: '30px', paddingTop: '20px', textAlign: 'center', fontSize: '0.8rem', color: '#999' }}>           
              &copy; 2026 Nova Loft Cloud Engineering Phase. All Rights Reserved. Delivered via Novaloft Team Clusters.        
            </div>        
          </footer>     
        </Router>   
      </WishlistProvider>
    </CartProvider>
  ); 
}   

export default App;