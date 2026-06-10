// frontend/src/main.jsx 
import React, { StrictMode } from 'react'; 
import { createRoot } from 'react-dom/client'; 
import App from './App.jsx'; 
import './index.css'; 
import { CartProvider } from './context/CartContext'; 
import { WishlistProvider } from './context/WishlistContext'; 
 
createRoot(document.getElementById('root')).render( 
  <StrictMode> 
    <WishlistProvider> 
      <CartProvider> 
        <App /> 
      </CartProvider> 
    </WishlistProvider> 
  </StrictMode> 
);
