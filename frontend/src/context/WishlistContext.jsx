import React, { createContext, useState, useEffect } from 'react'; 
 
export const WishlistContext = createContext(); 
 
export const WishlistProvider = ({ children }) => { 
  const [wishlistItems, setWishlistItems] = useState(() => { 
    const saved = localStorage.getItem('novaloft_wishlist'); 
    return saved ? JSON.parse(saved) : []; 
  }); 
 
  useEffect(() => { 
    localStorage.setItem('novaloft_wishlist', JSON.stringify(wishlistItems)); 
  }, [wishlistItems]); 
 
  const toggleWishlist = (product) => { 
    setWishlistItems((prev) => { 
      const exists = prev.find(item => item._id === product._id); 
      if (exists) { 
        return prev.filter(item => item._id !== product._id); 
      } else { 
        return [...prev, product]; 
      } 
    }); 
  }; 
 
  return ( 
    <WishlistContext.Provider value={{ wishlistItems, toggleWishlist }}> 
      {children} 
    </WishlistContext.Provider> 
  ); 
}; 