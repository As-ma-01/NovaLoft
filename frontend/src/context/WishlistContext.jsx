import React, { createContext, useState, useEffect } from 'react';

// Create and export the Context
export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState(() => {
        // Load initial wishlist state from localStorage safely
        const savedWishlist = localStorage.getItem('wishlist');
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    // Keep localStorage in sync whenever items change
    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    // Add or remove item from wishlist dynamically
    const toggleWishlist = (product) => {
        setWishlistItems((prevItems) => {
            const isAlreadyInWishlist = prevItems.some((item) => item._id === product._id);
            if (isAlreadyInWishlist) {
                return prevItems.filter((item) => item._id !== product._id);
            } else {
                return [...prevItems, product];
            }
        });
    };

    return (
        <WishlistContext.Provider value={{ wishlistItems, toggleWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};