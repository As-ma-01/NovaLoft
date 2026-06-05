import React, { createContext, useState, useEffect } from 'react'; 
 
export const CartContext = createContext(); 
 
export const CartProvider = ({ children }) => { 
    // Load initial cart array value from browser storage if it exists 
    const [cartItems, setCartItems] = useState(() => { 
        const savedCart = localStorage.getItem('providence_cart'); 
        return savedCart ? JSON.parse(savedCart) : []; 
    }); 
 
    // Automatically synchronize localStorage whenever the cart changes 
    useEffect(() => { 
        localStorage.setItem('providence_cart', JSON.stringify(cartItems)); 
    }, [cartItems]); 
     // 1. ADD ITEM TO CART 
    const addToCart = (product) => { 
        setCartItems((prevItems) => { 
            const exists = prevItems.find((item) => item._id === 
product._id); 
            if (exists) { 
                // If product already in cart, increment quantity safely 
                return prevItems.map((item) => 
                    item._id === product._id ? { ...item, quantity: 
item.quantity + 1 } : item 
                ); 
            } 
            // Add new cart entry with default unit quantity 1 
            return [...prevItems, { ...product, quantity: 1 }]; 
        }); 
        alert(`${product.title} added to shopping cart!`); 
    }; 
 
    // 2. REMOVE ITEM FROM CART 
    const removeFromCart = (id) => { 
        setCartItems((prevItems) => prevItems.filter((item) => item._id !== 
id)); 
    }; 
 
    // 3. UPDATE QUANTITY SPECIFICALLY 
    const updateQuantity = (id, qty) => { 
        if (qty <= 0) { 
            removeFromCart(id); 
            return; 
        } 
        setCartItems((prevItems) => 
            prevItems.map((item) => (item._id === id ? { ...item, quantity: 
Number(qty) } : item)) 
        ); 
    }; 
     // 4. CLEAR ENTIRE CART (Used during Checkout complete phase by Pravya) 
    const clearCart = () => { 
        setCartItems([]); 
    }; 
 
    // Calculate total checkout billing metric aggregates dynamically 
    const getCartTotal = () => { 
        return cartItems.reduce((acc, item) => acc + item.price * 
item.quantity, 0).toFixed(2); 
    }; 
 
    // Hook logic onto window temporarily to bridge older layout versions smoothly 
    useEffect(() => { 
        window.addToCart = addToCart; 
    }, [cartItems]); 
 
    return ( 
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, 
updateQuantity, clearCart, getCartTotal }}> 
            {children} 
        </CartContext.Provider> 
    ); 
}; 