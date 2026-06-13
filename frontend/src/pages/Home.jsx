// frontend/src/pages/Home.jsx
import React from 'react'; 
import { Link } from 'react-router-dom'; 

const Home = () => { 
    // Preserving your 4 database-mapped category strings cleanly
    const categories = ['Men', 'Women', 'Kids', 'Accessories'];

    return ( 
        <div style={{ 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif', 
            backgroundColor: '#FFFFFF', 
            minHeight: '100vh',
            color: '#1A1A1A'
        }}> 
            
            {/* Ultra-Minimal, Low-Profile Hero Section */} 
            <div style={{  
                backgroundColor: '#FFFFFF',  
                padding: '70px 40px 50px 40px', // Tight, deliberate spacing
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center', 
                textAlign: 'center',
                borderBottom: '1px solid #F0F0F0' // Whisper-thin minimalist divider line
            }}> 
                <h1 style={{ 
                    fontSize: '1.6rem', // Significantly downsized for quiet luxury appeal
                    marginBottom: '10px',
                    fontWeight: '300', // Light font weight for editorial styling
                    letterSpacing: '4px', // Elegant wide character kerning
                    textTransform: 'uppercase'
                }}>
                    Nova Loft
                </h1> 
                
                <p style={{ 
                    color: '#707070', // Soft, delicate gray for a clean secondary hierarchy
                    fontSize: '0.85rem', 
                    marginBottom: '24px',
                    maxWidth: '400px',
                    lineHeight: '1.6',
                    letterSpacing: '0.5px'
                }}> 
                    Premium clothing lines curated for modern lifestyles.
                </p> 

                <Link to="/products"> 
                    <button style={{  
                        background: '#1A1A1A', // Sharp solid contrast accent
                        color: '#FFFFFF',  
                        padding: '10px 28px',  
                        border: 'none',  
                        borderRadius: '0px', // Perfectly square corners look premium and clean
                        cursor: 'pointer', 
                        fontSize: '0.8rem',
                        fontWeight: '500',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    > 
                        Explore
                    </button> 
                </Link> 
            </div> 

            {/* Flat Layout Minimalist Grid Section */} 
            <div style={{ maxWidth: '960px', margin: '40px auto', padding: '0 30px' }}> 
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: '16px' 
                }}> 
                    {categories.map((cat) => ( 
                        <Link 
                            key={cat} 
                            to={`/products?category=${cat}`} 
                            style={{ textDecoration: 'none' }}
                        > 
                            <div style={{  
                                backgroundColor: '#FFFFFF', 
                                height: '64px', // Extremely compact, low-profile height
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '10px 20px',  
                                borderRadius: '0px', // Flat edges
                                border: '1px solid #E5E5E5', // Clean, crisp framing boxes
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#1A1A1A'; // Soft interaction indicator
                                e.currentTarget.style.backgroundColor = '#FAFAFA';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#E5E5E5';
                                e.currentTarget.style.backgroundColor = '#FFFFFF';
                            }}
                            > 
                                <span style={{
                                    margin: 0,
                                    fontWeight: '400', 
                                    textTransform: 'lowercase', // Sophisticated boutique formatting style
                                    fontStyle: 'italic',
                                    letterSpacing: '1px',
                                    color: '#444444', 
                                    fontSize: '0.9rem'
                                }}>
                                    {cat} collection
                                </span> 
                            </div> 
                        </Link> 
                    ))} 
                </div> 
            </div>

        </div> 
    ); 
}; 

export default Home;
