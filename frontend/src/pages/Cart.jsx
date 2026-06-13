// frontend/src/pages/Cart.jsx
import React, { useContext } from 'react'; 
import { CartContext } from '../context/CartContext'; 
import { Link, useNavigate } from 'react-router-dom'; 
 
const Cart = () => { 
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext); 
    const navigate = useNavigate();

    // Helper to extract safe image source string
    const getImageSrc = (product) => {
        if (product && product.imageUrls) {
            return Array.isArray(product.imageUrls) ? product.imageUrls : product.imageUrls;
        }
        return 'https://via.placeholder.com/100x130';
    };

    return (
        <div style={{ maxWidth: '900px', margin: '60px auto', padding: '0 20px', fontFamily: '-apple-system, sans-serif' }}>
            {/* Clean minimalist header */}
            <h2 style={{ 
                fontSize: '2.2rem', 
                fontWeight: '300', 
                letterSpacing: '2px', 
                color: '#1A1A1A',
                marginBottom: '50px',
                textAlign: 'center',
                textTransform: 'uppercase'
            }}>
                Your Shopping Cart
            </h2>

            {cartItems.length === 0 ? (
                <div style={{ marginTop: '60px', padding: '40px 20px', textAlign: 'center' }}>
                    <p style={{ 
                        fontSize: '1rem', 
                        color: '#707070', 
                        letterSpacing: '0.5px',
                        fontStyle: 'italic',
                        marginBottom: '30px'
                    }}>
                        Your cart is currently empty.
                    </p>
                    
                    <Link to="/products" style={{ textDecoration: 'none' }}>
                        <button style={{
                            background: '#1A1A1A',
                            color: '#FFFFFF',
                            padding: '12px 32px',
                            border: 'none',
                            borderRadius: '0px', 
                            fontSize: '0.8rem',
                            fontWeight: '500',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'opacity 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                            Go Browse Clothing &rarr;
                        </button>
                    </Link>
                </div>
            ) : (
                <div>
                    {/* Cart Items Header Column Names */}
                    <div style={{ display: 'flex', borderBottom: '1px solid #E5E5E5', paddingBottom: '15px', marginBottom: '20px', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070' }}>
                        <div style={{ flex: 2 }}>Product Description</div>
                        <div style={{ flex: 1, textAlign: 'center' }}>Quantity</div>
                        <div style={{ flex: 1, textAlign: 'right' }}>Total Price</div>
                    </div>

                    {/* Loop through actual active cart values */}
                    {cartItems.map((item) => (
                        <div key={item._id} style={{ display: 'flex', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #F5F5F5' }}>
                            
                            {/* 1. Product Info Column */}
                            <div style={{ flex: 2, display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <img 
                                    src={getImageSrc(item)} 
                                    alt={item.title} 
                                    style={{ width: '80px', aspectRatio: '3/4', objectFit: 'cover', border: '1px solid #F0F0F0', backgroundColor: '#FAFAFA' }} 
                                />
                                <div>
                                    <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', fontWeight: '400', color: '#1A1A1A', textTransform: 'capitalize' }}>
                                        {item.title}
                                    </h4>
                                    <p style={{ margin: '0 0 10px 0', fontSize: '0.75rem', color: '#888888', textTransform: 'uppercase' }}>
                                        {item.category} Details
                                    </p>
                                    <button 
                                        onClick={() => removeFromCart(item._id)}
                                        style={{ background: 'none', border: 'none', padding: 0, color: '#999', fontSize: '0.75rem', textDecoration: 'underline', cursor: 'pointer' }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#E76F51'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
                                    >
                                        Remove Item
                                    </button>
                                </div>
                            </div>

                            {/* 2. Quantity Modifier Action Buttons Column */}
                            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                <button 
                                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                    style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.9rem' }}
                                >
                                    -
                                </button>
                                <span style={{ fontSize: '0.9rem', width: '25px', textAlign: 'center', fontWeight: '400' }}>
                                    {item.quantity}
                                </span>
                                <button 
                                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                    style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.9rem' }}
                                >
                                    +
                                </button>
                            </div>

                            {/* 3. Item Calculation Column Subtotals */}
                            <div style={{ flex: 1, textAlign: 'right', fontSize: '0.95rem', fontWeight: '500', color: '#1A1A1A' }}>
                                ₹{(item.price * item.quantity)}
                            </div>

                        </div>
                    ))}

                    {/* Order Summary & Final Summary Block */}
                    <div style={{ borderTop: '1px solid #E5E5E5', marginTop: '40px', paddingTop: '30px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '280px', marginBottom: '25px' }}>
                            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070' }}>Subtotal:</span>
                            <span style={{ fontSize: '1.2rem', fontWeight: '500', color: '#1A1A1A' }}>₹{getCartTotal()}</span>
                        </div>
                        
                        <button 
                            onClick={() => navigate('/checkout')}
                            style={{ 
                                width: '280px', 
                                padding: '14px', 
                                background: '#1A1A1A', 
                                color: '#FFFFFF', 
                                border: 'none', 
                                borderRadius: '0px', 
                                fontSize: '0.8rem', 
                                fontWeight: '500', 
                                letterSpacing: '1.5px', 
                                textTransform: 'uppercase', 
                                cursor: 'pointer',
                                transition: 'opacity 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                            Proceed To Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}; 
 
export default Cart;