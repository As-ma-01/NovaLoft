// frontend/src/pages/ProductListing.jsx
import React, { useState, useEffect, useContext } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const ProductListing = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const location = useLocation();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);

    // Read routing parameter tags straight from active URL address window
    const params = new URLSearchParams(location.search);
    const category = params.get('category') || 'All';
    const subCategory = params.get('subCategory') || 'All';

    // Single unified API synchronization loop hook
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let url = `http://localhost:5000/api/products?category=${category}`;
                if (subCategory && subCategory !== 'All') {
                    url += `&subCategory=${subCategory}`;
                }
                if (search) {
                    url += `&search=${search}`;
                }

                const res = await axios.get(url);
                setProducts(res.data);
            } catch (err) {
                console.error('Error fetching products:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [location.search, search, category, subCategory]); 

    const getImageSrc = (product) => {
        if (!product) return 'https://via.placeholder.com/200';
        if (Array.isArray(product.imageUrls)) return product.imageUrls || 'https://via.placeholder.com/200';
        return product.imageUrls || 'https://via.placeholder.com/200';
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Our Collections</h2>

            {/* Search and Filter Controls Group */}
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '30px' }}>
                <input
                    type="text"
                    placeholder="Search for items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: '10px', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
                
                {/* Main Category Dropdown Selector */}
                <select
                    value={category}
                    onChange={(e) => {
                        const selectedCat = e.target.value;
                        if (selectedCat === 'All') {
                            navigate('/products');
                        } else {
                            navigate(`/products?category=${selectedCat}`);
                        }
                    }}
                    style={{ padding: '10px', width: '180px', border: '1px solid #ccc', borderRadius: '4px' }}
                >
                    <option value="All">All Categories</option>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids Collection</option>
                    <option value="Accessories">Accessories</option>
                </select>

                {/* Conditional Sub-Category Dropdown for Accessories */}
                {category === 'Accessories' && (
                    <select
                        value={subCategory}
                        onChange={(e) => {
                            navigate(`/products?category=Accessories&subCategory=${e.target.value}`);
                        }}
                        style={{
                            padding: '10px',
                            width: '180px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            marginLeft: '10px',
                        }}
                    >
                        <option value="All">All Accessories Types</option>
                        <option value="General">General</option>
                        <option value="Bags">Bags & Backpacks</option>
                        <option value="Belts">Premium Leather Belts</option>
                        <option value="Watches">Luxury Timepieces</option>
                        <option value="Footwear">Footwear</option>
                        <option value="Jewellery">Jewellery</option>
                    </select>
                )}

                {/* Conditional Sub-Category Dropdown for Kids Collection */}
                {category === 'Kids' && (
                    <select
                        value={subCategory}
                        onChange={(e) => {
                            navigate(`/products?category=Kids&subCategory=${e.target.value}`);
                        }}
                        style={{
                            padding: '10px',
                            width: '180px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            marginLeft: '10px',
                        }}
                    >
                        <option value="All">All Kids Types</option>
                        <option value="Infants">Infants (0-2 Yrs)</option>
                        <option value="Boys">Boys Clothing</option>
                        <option value="Girls">Girls Clothing</option>
                        <option value="Toys">Toys & Games</option>
                    </select>
                )}
            </div>

            {/* Catalog Grid Renderer */}
            {loading ? (
                <p style={{ textAlign: 'center' }}>Loading clothing catalog...</p>
            ) : products.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#666' }}>No products found matching your criteria.</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}>
                    {products.map((product) => (
                        <div
                            key={product._id}
                            style={{
                                border: '1px solid #ddd',
                                padding: '15px',
                                borderRadius: '4px',
                                textAlign: 'center',
                                background: '#fff',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                minHeight: '360px',
                            }}
                        >
                            <Link
                                to={`/products/${product._id}`}
                                style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }}
                            >
                                <img
                                    src={getImageSrc(product)}
                                    alt={product.title}
                                    style={{ width: '100%', height: '220px', objectFit: 'cover', marginBottom: '15px', borderRadius: '4px' }}
                                />
                                <h3 style={{ fontSize: '1.1rem', margin: '0 0 10px' }}>{product.title}</h3>
                            </Link>

                            <div style={{ marginTop: 'auto' }}>
                                <p style={{ fontWeight: 'bold', fontSize: '1.2rem', margin: '10px 0' }}>₹{product.price}</p>
                                <button
                                    onClick={() => addToCart(product)}
                                    style={{
                                        background: '#000',
                                        color: '#fff',
                                        border: 'none',
                                        width: '100%',
                                        padding: '10px',
                                        cursor: 'pointer',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductListing;