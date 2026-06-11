import React, { useState, useEffect } from 'react'; 
import { useLocation } from 'react-router-dom'; 
import axios from 'axios'; 
 
const ProductListing = () => { 
    const [products, setProducts] = useState([]); 
    const [loading, setLoading] = useState(true); 
    const [search, setSearch] = useState(''); 
    const [category, setCategory] = useState('All'); 
     
    const location = useLocation(); 
 
    // Parse URL query parameters (e.g., if redirected from Home Page categories) 
    useEffect(() => { 
        const params = new URLSearchParams(location.search); 
        const catParam = params.get('category'); 
        if (catParam) { 
            setCategory(catParam); 
        } 
    }, [location]); 
 
    // Fetch products whenever category or search query changes 
    useEffect(() => { 
        const fetchProducts = async () => { 
            setLoading(true); 
            try { 
                // Build API request URL dynamically 
                let url = `http://localhost:5000/api/products?category=${category}`; 
                if (search) { 
                    url += `&search=${search}`; 
                } 
                 
                const res = await axios.get(url); 
                setProducts(res.data); 
            } catch (err) { 
                console.error("Error fetching products:", err); 
            } finally { 
                setLoading(false); 
            } 
        }; 
 
        fetchProducts(); 
    }, [category, search]); 
 
    return ( 
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}> 
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Our Collections</h2> 
 
            {/* Search and Filter Controls */} 
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}> 
                <input  
                    type="text"  
                    placeholder="Search for items..."  
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                    style={{ padding: '10px', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }} 
                /> 
                 
                <select value={category} onChange={(e) => { 
                    setCategory(e.target.value); setSubCategory('All'); }} style={{ padding: '10px', width: '150px', border: '1px solid #ccc', borderRadius: '4px' }}>   
                        <option value="All">All Categories</option>   
                        <option value="Men">Men</option>   
                        <option value="Women">Women</option>   
                        <option value="Kids">Kids Collection</option>   
                        <option value="Accessories">Accessories</option> 
                        </select>  
                        {category === 'Accessories' && (   
                            <select value={subCategory} onChange={(e) => 
                            setSubCategory(e.target.value)} style={{ padding: '10px', width: '150px', border: '1px solid #ccc', borderRadius: '4px', marginLeft: '10px' }}>     
                                <option value="All">All Accessories Types</option>     
                                <option value="Bags">Bags & Backpacks</option>     
                                <option value="Belts">Premium Leather Belts</option>     
                                <option value="Watches">Luxury Timepieces</option>   
                                </select> 
                            )} 
            </div> 
 
            {/* Products Grid display */} 
            {loading ? ( 
                <p style={{ textAlign: 'center' }}>Loading clothing catalog...</p> 
            ) : products.length === 0 ? ( 
                <p style={{ textAlign: 'center', color: '#666' }}>No products found matching your criteria.</p> 
            ) : ( 
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}> 
                    {products.map((product) => ( 
                        <div key={product._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '4px', textAlign: 'center', background: '#fff' }}> 
                            <img  
                                src={product.imageUrls && product.imageUrls ? product.imageUrls : 'https://via.placeholder.com/200'}  
                                alt={product.title}  
                                style={{ width: '100%', height: '220px', objectFit: 'cover', marginBottom: '10px' }} 
                            /> 
                            
                            <h3 style={{ fontSize: '1.1rem', margin: '10px 0' }}>{product.title}</h3> 
                            <p style={{ color: '#777', fontSize: '0.9rem', height: '40px', overflow: 'hidden' }}>{product.description}</p> 
                            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', margin: '10px 0' }}>₹{product.price}</p> 
                             
                             <div style={{ margin: '10px 0', display: 'flex', gap: '5px', justifyContent: 'center' }}>   
                                {product.sizes && product.sizes.map(sz => (     
                                    <span key={sz} style={{ padding: '3px 8px', border: '1px solid #aaa', fontSize: '0.8rem', borderRadius: '3px', background: '#f5f5f5' }}>{sz}</span>  
                                     ))} 
                            </div> 
                            <div style={{ margin: '10px 0' }}> 
                                {product.offerPrice ? ( 
                                    <> 
                                    <span style={{ textDecoration: 'line-through', color: '#999', marginRight: '10px' }}>₹{product.price}</span> 
                                    <span style={{ fontWeight: 'bold', color: 'red', fontSize: '1.3rem' }}>₹{product.offerPrice}</span> 
                                    <div style={{ fontSize: '0.8rem', color: 'green', fontWeight: 'bold' }}> 
                                        ({Math.round(((product.price - product.offerPrice) / product.price) * 100)}% OFF) 
                                    </div> 
                                    </> 
                                    ) : ( 
                                    <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{product.price}</span> )} 
                            </div> 
                            
                            <button  
                                onClick={() => { 
                                    // Trigger global cart state action from Arunima's logic 
                                    if (window.addToCart) { 
                                        window.addToCart(product); 
                                    } else { 
                                        alert("Cart system initializing... Item metadata tracked!"); 
                                    } 
                                }} 
                                style={{ background: '#000', color: '#fff', border: 'none', width: '100%', padding: '10px', cursor: 'pointer', fontWeight: 'bold' }} 
                            > 
                                Add to Cart 
                            </button> 
                        </div> 
                    ))} 
                </div> 
            )} 
        </div> 
    ); 
}; 
 
export default ProductListing;