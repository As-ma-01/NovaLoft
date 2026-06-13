import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { Heart } from 'lucide-react';

const ProductListing = () => {
    // 1. Consume Global State Hooks safely
    const { wishlistItems, toggleWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    // 2. Component Layout States
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const location = useLocation();
    const navigate = useNavigate();

    // 3. Synchronize routing query parameter configurations directly from active URL address bar
    const params = new URLSearchParams(location.search);
    const category = params.get('category') || 'All';
    const subCategory = params.get('subCategory') || 'All';

    // 4. Single Unified Data Fetching Synchronization Hook
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // Keep 'All' category clean or pass query filters to API routing parameters
                let url = `http://localhost:5000/api/products`;
                const queryParams = [];

                if (category && category !== 'All') {
                    queryParams.push(`category=${category.toLowerCase()}`);
                }
                if (subCategory && subCategory !== 'All') {
                    queryParams.push(`subCategory=${subCategory.toLowerCase()}`);
                }
                if (search) {
                    queryParams.push(`search=${encodeURIComponent(search)}`);
                }

                if (queryParams.length > 0) {
                    url += `?${queryParams.join('&')}`;
                }

                const res = await axios.get(url);
                
                // Defensive array assignment guard block
                if (res.data) {
                    setProducts(Array.isArray(res.data) ? res.data : res.data.products || []);
                } else {
                    setProducts([]);
                }
            } catch (err) {
                console.error('Error fetching products from database collection endpoints:', err);
                setProducts([]); // Fallback state array on broken connection requests
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [location.search, search, category, subCategory]);

    // 5. Safe Image fallback check validator
    const getImageSrc = (product) => {
        if (product && product.imageUrls) {
            return Array.isArray(product.imageUrls) ? product.imageUrls : product.imageUrls;
        }
        return 'https://via.placeholder.com/200';
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Our Collections</h2>

            {/* Search and Advanced Filter Panel Header Layout Row */}
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '30px' }}>
                <input
                    type="text"
                    placeholder="Search for items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: '10px', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
                
                {/* Main Category Filter Selector Dropdown */}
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

                {/* Conditional Sub-Category Filtering Dropdown for Accessories Section */}
                {category === 'Accessories' && (
                    <select
                        value={subCategory}
                        onChange={(e) => {
                            navigate(`/products?category=Accessories&subCategory=${e.target.value}`);
                        }}
                        style={{ padding: '10px', width: '180px', border: '1px solid #ccc', borderRadius: '4px' }}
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

                {/* Conditional Sub-Category Filtering Dropdown for Kids Collection Section */}
                {category === 'Kids' && (
                    <select
                        value={subCategory}
                        onChange={(e) => {
                            navigate(`/products?category=Kids&subCategory=${e.target.value}`);
                        }}
                        style={{ padding: '10px', width: '180px', border: '1px solid #ccc', borderRadius: '4px' }}
                    >
                        <option value="All">All Kids Types</option>
                        <option value="Infants">Infants (0-2 Yrs)</option>
                        <option value="Boys">Boys Clothing</option>
                        <option value="Girls">Girls Clothing</option>
                        <option value="Toys">Toys & Games</option>
                    </select>
                )}
            </div>

            {/* Core Display State Grid Pipeline */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '40px', fontSize: '1.2rem', color: '#555' }}>
                    Loading Nova Loft catalog assets...
                </div>
            ) : !products || products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '1.1rem' }}>
                    No products found in this category.
                </div>
            ) : (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '30px',
                    }}
                >
                    {products.map((product) => {
                        // Safe context evaluations checking for profile item synchronization tags
                        const isWishlisted = wishlistItems 
                            ? wishlistItems.some((item) => item._id === product._id) 
                            : false;

                        return (
                            <div
                                key={product._id}
                                style={{
                                    border: '1px solid #eaeaea',
                                    borderRadius: '8px',
                                    padding: '16px',
                                    textAlign: 'center',
                                    position: 'relative',
                                    backgroundColor: '#fff',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    height: '100%'
                                }}
                            >
                                <div>
                                    {/* Product Portrait Frame Media Image */}
                                    <img
                                        src={getImageSrc(product)}
                                        alt={product.title || 'Nova Loft Clothing Item'}
                                        style={{
                                            width: '100%',
                                            height: '220px',
                                            objectFit: 'cover',
                                            borderRadius: '4px',
                                            marginBottom: '12px',
                                        }}
                                    />

                                    {/* Text Content */}
                                    <h3 style={{ fontSize: '1.05rem', margin: '10px 0 5px 0', color: '#333', fontWeight: '600' }}>
                                        {product.title}
                                    </h3>
                                    <p style={{ fontWeight: 'bold', color: '#111', margin: '0 0 15px 0', fontSize: '1.1rem' }}>
                                        ${product.price}
                                    </p>
                                </div>

                                {/* Dynamic Interactive Actions Footer Box */}
                                <div style={{ marginTop: 'auto' }}>
                                    <button
                                        onClick={() => addToCart && addToCart(product)}
                                        style={{
                                            width: '100%',
                                            padding: '10px',
                                            backgroundColor: '#000',
                                            color: '#fff',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            fontSize: '0.9rem',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333'}
                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000'}
                                    >
                                        Add To Cart
                                    </button>
                                </div>

                                {/* Global Wishlist State Heart Toggle Action Button */}
                                <button
                                    onClick={() => toggleWishlist && toggleWishlist(product)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        position: 'absolute',
                                        top: '12px',
                                        right: '12px',
                                        padding: '5px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        zIndex: 2
                                    }}
                                    aria-label="Toggle Wishlist"
                                >
                                    <Heart 
                                        size={24} 
                                        fill={isWishlisted ? 'red' : 'none'} 
                                        color={isWishlisted ? 'red' : '#777'} 
                                    />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default ProductListing;