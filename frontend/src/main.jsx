import React ,{StrictMode} from 'react'
import ReactDOM from 'react-dom/client';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// 1. Import your brand new provider
import { CartProvider } from './context/CartContext.jsx' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Wrap the whole App component inside the provider */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>,
  
)
