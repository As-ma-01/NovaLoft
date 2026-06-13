import React, { useContext } from 'react';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Wishlist = () => {
    const { wishlistItems, toggleWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    return (
        <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ borderBottom: '2px solid #000', paddingBottom: '10px' }}>My Wishlist</h2>
            
            {wishlistItems.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <p style={{ fontSize: '1.2rem', color: '#666' }}>Your wishlist is empty.</p>
                    <Link to="/products" style={{ color: '#000', fontWeight: 'bold' }}>Go Browse Clothing Items &rarr;</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px', marginTop: '20px' }}>
                    {wishlistItems.map((item) => (
                        <div key={item._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '4px', textAlign: 'center', background: '#fff', position: 'relative' }}>
                            <img 
                                src={item.imageUrls && item.imageUrls[0] ? item.imageUrls[0] : 'https://via.placeholder.com/200'} 
                                alt={item.title} 
                                style={{ width: '100%', height: '220px', objectFit: 'cover', marginBottom: '10px' }}
                            />
                            <h3 style={{ fontSize: '1.1rem', margin: '10px 0' }}>{item.title}</h3>
                            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', margin: '10px 0' }}>${item.price}</p>
                            
                            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                <button 
                                    onClick={() => addToCart(item)}
                                    style={{ flex: 2, background: '#000', color: '#fff', border: 'none', padding: '10px', cursor: 'pointer', fontWeight: 'bold' }}
                                >
                                    Add to Cart
                                </button>
                                <button 
                                    onClick={() => toggleWishlist(item)}
                                    style={{ flex: 1, background: '#fff', color: 'red', border: '1px solid red', padding: '10px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' }}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;