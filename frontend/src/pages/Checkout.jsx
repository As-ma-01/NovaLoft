import React, { useState, useContext } from 'react'; 
import { CartContext } from '../context/CartContext'; 
import axios from 'axios'; 
 
const Checkout = () => { 
    const { cartItems, getCartTotal, clearCart } = useContext(CartContext); 
    const [shipping, setShipping] = useState({ address: '', city: '', postalCode: '', country: '' }); 
    const [isProcessing, setIsProcessing] = useState(false); 
    const [orderSuccess, setOrderSuccess] = useState(false); 
 
    const handlePaymentSubmit = async (e) => { 
        e.preventDefault(); 
        setIsProcessing(true); 
 
        try { 
            // Reformat the line item objects array format to comply with backend schemas 
            // frontend/src/pages/Checkout.jsx custom code block update 
            const formattedItems = cartItems.map(item => { // Use lower price if an offer price exists on the product metadata matrix 
                const finalCalculatedPrice = item.offerPrice && item.offerPrice < item.price ? item.offerPrice : item.price; 
            return { 
                title: item.title, 
                quantity: item.quantity, 
                price: finalCalculatedPrice, 
                product: item._id 
            }; 
        }); 
 
            const checkoutPayload = { 
                orderItems: formattedItems, 
                shippingAddress: shipping, 
                totalPrice: Number(getCartTotal()), 
                paymentId: "MOCK_PAY_GWAY_" + Math.random().toString(36).substr(2, 9).toUpperCase() 
            }; 
 
            // Retrieve token generated during Asma's registration setup cycle 
            const token = localStorage.getItem('token'); 
            const config = { 
                headers: { 
                    'Content-Type': 'application/json', 
                    Authorization: `Bearer ${token}` 
                } 
            }; 
 
            const response = await axios.post('http://localhost:5000/api/orders', checkoutPayload, config); 
 
            if (response.status === 201) { 
                setOrderSuccess(true); 
                clearCart(); // Clear Arunima's state to prevent double checkouts 
            } 
        } catch (err) { 
            alert(err.response?.data?.message || "An error occurred handling payment execution gateway profiles."); 
        } finally { 
            setIsProcessing(false); 
        } 
    }; 
 
    if (orderSuccess) { 
        return ( 
            <div style={{ maxWidth: '500px', margin: '80px auto', textAlign: 'center', padding: '40px', border: '1px solid #eee', background: '#fff' }}> 
                <h2 style={{ color: 'green' }}>  Order Placed Successfully!</h2> 
                <p style={{ margin: '15px 0', color: '#555' }}>Thank you for shopping with Nova Loft. Your transaction hash was logged successfully.</p> 
                <a href="/products" style={{ display: 'inline-block', padding: '10px 20px', background: '#000', color: '#fff', textDecoration: 'none', marginTop: '10px' }}>Shop More Lines</a> 
            </div> 
        ); 
    } 
 
    return ( 
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}> 
            <h2>Secure Checkout Pipeline</h2> 
            <p style={{ color: '#666' }}>Amount Due: <strong style={{ color: '#000', fontSize: '1.2rem' }}>₹{getCartTotal()}</strong></p> 
             
            <form onSubmit={handlePaymentSubmit} style={{ marginTop: '20px' 
}}> 
                <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#444' }}>1. Delivery Address</h3> 
                <input type="text" placeholder="Street Address" required onChange={(e) => setShipping({...shipping, address: e.target.value})} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} /> 
                <input type="text" placeholder="City" required onChange={(e) => setShipping({...shipping, city: e.target.value})} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} /> 
                <input type="text" placeholder="Postal Code" required onChange={(e) => setShipping({...shipping, postalCode: e.target.value})} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} /> 
                <input type="text" placeholder="Country" required onChange={(e) => setShipping({...shipping, country: e.target.value})} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '20px', boxSizing: 'border-box' }} /> 
 
                <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#444' }}>2. Payment Processing Verification</h3> 
                <div style={{ border: '1px solid #ccc', padding: '20px', background: '#fcfcfc', marginBottom: '20px', borderRadius: '4px' }}> 
                    <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#666' }}>  Mock Secure Merchant Payment Environment Active</p> 
                    <input type="text" placeholder="Card Number (XXXX XXXX XXXX XXXX)" required disabled style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }} defaultValue="4242 •••• •••• 4242" /> 
                </div> 
 
                <button  
                    type="submit"  
                    disabled={cartItems.length === 0 || isProcessing} 
                    style={{ width: '100%', padding: '12px', background: '#000', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem' }} 
                > 
                    {isProcessing ? "Authorizing Funds..." : `Authorize Payment of ₹${getCartTotal()}`} 
                </button> 
            </form> 
        </div> 
    ); 
}; 
 
export default Checkout; 