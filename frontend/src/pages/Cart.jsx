import React, { useContext } from 'react'; 
import { CartContext } from '../context/CartContext'; 
import { Link } from 'react-router-dom'; 
 
const Cart = () => { 
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext); 
 
    // frontend/src/pages/Cart.jsx

return (
  <div style={{ maxWidth: '800px', margin: '60px auto', padding: '20px', textAlign: 'center' }}>
    {/* Clean header without the heavy black bottom border */}
    <h2 style={{ 
        fontSize: '2.2rem', 
        fontWeight: '300', // Lighter weight for a high-end luxury feel
        letterSpacing: '2px', 
        color: '#1A1A1A',
        marginBottom: '50px',
        textTransform: 'uppercase'
    }}>
      Your Shopping Cart
    </h2>

    {cartItems.length === 0 ? (
      <div style={{ marginTop: '60px', padding: '40px 20px' }}>
        <p style={{ 
            fontSize: '1rem', 
            color: '#707070', 
            letterSpacing: '0.5px',
            fontStyle: 'italic',
            marginBottom: '30px'
        }}>
          Your cart is currently empty.
        </p>
        
        {/* Sleek, flat minimalist button instead of an underlined link */}
        <Link to="/products" style={{ textDecoration: 'none' }}>
          <button style={{
              background: '#1A1A1A',
              color: '#FFFFFF',
              padding: '12px 32px',
              border: 'none',
              borderRadius: '0px', // Crisp square edges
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
      /* ... Rest of your existing filled cart loop items code remains exactly the same ... */
      <div></div>
    )}
  </div>
);
}; 
 
export default Cart;