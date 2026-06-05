
import React, { useContext } from 'react'; 
import { CartContext } from '../context/CartContext'; 
import { Link } from 'react-router-dom'; 
 
const Cart = () => { 
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext); 
 
    return ( 
        <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}> 
            <h2 style={{ borderBottom: '2px solid #000', paddingBottom: '10px' }}>Your Shopping Cart</h2> 
             
            {cartItems.length === 0 ? ( 
                <div style={{ textAlign: 'center', marginTop: '40px' }}> 
                    <p style={{ fontSize: '1.2rem', color: '#666' }}>Your cart is empty.</p> 
                    <Link to="/products" style={{ color: '#000', fontWeight: 'bold' }}>Go Browse Clothing Items &rarr;</Link> 
                </div> 
            ) : ( 
                <div> 
                    {/* List Items loops */} 
                    {cartItems.map((item) => (
                         <div key={item._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '15px 0' }}> 
                            <img  
                                src={item.imageUrls && item.imageUrls ? item.imageUrls : 'https://via.placeholder.com/100'}  
                                alt={item.title}  
                                style={{ width: '80px', height: '90px', objectFit: 'cover', borderRadius: '4px' }} 
                            /> 
                             
                            <div style={{ flex: '1', marginLeft: '20px' }}> 
                                <h4 style={{ margin: '0 0 5px 0' }}>{item.title}</h4> 
                                <p style={{ margin: 0, color: '#555', fontWeight: 'bold' }}>${item.price} each</p> 
                            </div> 
 
                            {/* Quantity manipulation selector mechanisms */} 
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}> 
                                <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ padding: '5px 10px', cursor: 'pointer' }}>-</button> 
                                <span style={{ fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{item.quantity}</span> 
                                <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={{ padding: '5px 10px', cursor: 'pointer' }}>+</button> 
                            </div> 
 
                            <div style={{ width: '100px', textAlign: 'right', fontWeight: 'bold' }}> 
                                ${(item.price * item.quantity).toFixed(2)} 
                            </div> 
 
                            <button  
                                onClick={() => removeFromCart(item._id)}  
                                style={{ marginLeft: '20px', background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '1rem' }} 
                            > 
                                Remove 
                            </button> 
                        </div> 
                    ))} 
 
                    {/* Order Calculation State Summary Section */} 
                    <div style={{ marginTop: '30px', textAlign: 'right', padding: '20px', background: '#f9f9f9', borderRadius: '4px' }}> 
                        <h3>Total Summary Amount</h3> 
                        <p style={{ fontSize: '1.6rem', fontWeight: 'bold', margin: '10px 0 20px 0' }}>${getCartTotal()}</p> 
                         
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}> 
                            <Link to="/products" style={{ color: '#000', textDecoration: 'underline' }}>&larr; Continue Shopping</Link> 
                            <Link to="/checkout"> 
                                <button style={{ background: '#000', color: '#fff', border: 'none', padding: '12px 30px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 'bold' }}> 
                                    Proceed to Checkout 
                                </button> 
                            </Link> 
                        </div> 
                    </div> 
                </div> 
            )} 
        </div> 
    ); 
}; 
 
export default Cart;
