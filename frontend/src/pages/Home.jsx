// frontend/src/pages/Home.jsx
import React from 'react'; 
import { Link } from 'react-router-dom'; 

const Home = () => { 
    // These exact category strings match your MongoDB schema expectations
    const categories = ['Men', 'Women', 'Kids', 'Accessories'];

    return ( 
        <div style={{ fontFamily: 'Arial, sans-serif' }}> 
            
            {/* Hero Section */} 
            <div style={{  
                background: '#f4f4f4',  
                padding: '80px 20px',  
                textAlign: 'center',  
                borderBottom: '1px solid #ddd'  
            }}> 
                <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Elevate Your Style</h1> 
                <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '20px' }}> 
                    Discover the latest trends in our premium curated clothing lines. 
                </p> 
                <Link to="/products"> 
                    <button style={{  
                        background: '#000',  
                        color: '#fff',  
                        padding: '12px 24px',  
                        border: 'none',  
                        cursor: 'pointer', 
                        fontSize: '1rem',
                        fontWeight: 'bold'
                    }}> 
                        Shop Latest Arrivals 
                    </button> 
                </Link> 
            </div> 

            {/* Category Grid Section */} 
            <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}> 
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Shop by Category</h2> 
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                    gap: '20px' 
                }}> 
                    {categories.map((cat) => ( 
                        <Link 
                            key={cat} 
                            to={`/products?category=${cat}`} 
                            style={{ textDecoration: 'none', color: '#000' }}
                        > 
                            <div style={{  
                                border: '1px solid #ccc',  
                                padding: '40px 20px',  
                                textAlign: 'center',  
                                background: '#fff', 
                                fontWeight: 'bold', 
                                textTransform: 'uppercase', 
                                letterSpacing: '1px',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                            }}> 
                                {cat} Collection &rarr; 
                            </div> 
                        </Link> 
                    ))} 
                </div> 
            </div>

        </div> 
    ); 
}; 

export default Home;
