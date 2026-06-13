// frontend/src/pages/ProductListing.jsx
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
    
    // State to handle the elegant detailed view popup modal
    const [selectedProduct, setSelectedProduct] = useState(null);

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
                
                if (res.data) {
                    setProducts(Array.isArray(res.data) ? res.data : res.data.products || []);
                } else {
                    setProducts([]);
                }
            } catch (err) {
                console.error('Error fetching products from database collection endpoints:', err);
                setProducts([]); 
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [location.search, search, category, subCategory]);

    // 5. Safe Image fallback check validator (FIXED: Extracts index 0 cleanly if array)
    const getImageSrc = (product) => {
        if (product && product.imageUrls) {
            return Array.isArray(product.imageUrls) ? product.imageUrls : product.imageUrls;
        }
        return 'https://via.placeholder.com/300x400';
    };

    // 6. Direct Purchase Option ("Buy It Now") Handler
    const handleDirectInstantPurchase = (product) => {
        if (addToCart) {
            addToCart(product); // Injects the product into the cart context layout state pipeline
            navigate('/checkout'); // Instantly forwards your buyer to Pravya's billing gateway
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', fontFamily: '-apple-system, sans-serif', backgroundColor: '#FFFFFF' }}>
            
            {/* Minimalist Title Section */}
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '2.2rem', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase', color: '#1A1A1A' }}>
                    Our Collections
                </h2>
                <div style={{ width: '40px', height: '1px', backgroundColor: '#1A1A1A', margin: '15px auto 0' }} />
            </div>

            {/* Search and Advanced Filter Panel Header Layout Row */}
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '50px' }}>
                <input
                    type="text"
                    placeholder="Search catalog..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: '10px 15px', width: '260px', border: '1px solid #E5E5E5', borderRadius: '0px', fontSize: '0.85rem' }}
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
                    style={{ padding: '10px 15px', border: '1px solid #E5E5E5', borderRadius: '0px', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer' }}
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
                        style={{ padding: '10px 15px', border: '1px solid #E5E5E5', borderRadius: '0px', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer' }}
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
                        style={{ padding: '10px 15px', border: '1px solid #E5E5E5', borderRadius: '0px', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer' }}
                    >
                        <option value="All">All Kids Types</option>
                        <option value="Infants">Infants (0-2 Yrs)</option>
                        <option value="Boys">Boys Clothing</option>
                        <option value="Girls">Girls Clothing</option>
                        <option value="Toys">Toys & Games</option>
                    </select>
                )}
            </div>

            {/* Core Display State Grid Pipeline - STRICT 4-COLUMN ALIGNMENT */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '40px', fontStyle: 'italic', color: '#707070', fontSize: '0.9rem' }}>
                    Loading Nova Loft catalog assets...
                </div>
            ) : !products || products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '1.1rem' }}>
                    No products found in this category.
                </div>
            ) : (
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(4, 1fr)', 
                    gap: '40px 25px' 
                }}>
                    {products.map((product) => {
                        const isWishlisted = wishlistItems 
                            ? wishlistItems.some((item) => item._id === product._id) 
                            : false;

                        return (
                            <div
                                key={product._id}
                                onClick={() => setSelectedProduct(product)} 
                                style={{ 
                                    backgroundColor: '#ffffff', 
                                    cursor: 'pointer', 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    position: 'relative',
                                    justifyContent: 'space-between',
                                    height: '100%'
                                }}
                            >
                                <div>
                                    {/* Unified Image Window Wrapper to normalize aspect ratios */}
                                    <div style={{ width: '100%', aspectRatio: '3/4', overflow: 'hidden', backgroundColor: '#FAFAFA', border: '1px solid #F0F0F0', marginBottom: '15px' }}>
                                        <img
                                            src={getImageSrc(product)}
                                            alt={product.title}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    </div>

                                    {/* Product Metadata Block */}
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <h3 style={{ margin: '0 0 4px 0', fontSize: '0.85rem', fontWeight: '400', letterSpacing: '0.5px', color: '#1A1A1A', textTransform: 'capitalize', lineHeight: '1.4' }}>
                                            {product.title}
                                        </h3>
                                        <span style={{ fontSize: '0.7rem', color: '#888888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                                            {product.category}
                                        </span>
                                        <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#1A1A1A', marginBottom: '12px' }}>
                                            ₹{product.price}
                                        </span>
                                    </div>
                                </div>

                                {/* ADD TO CART BUTTON - Styled elegantly for the row view */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation(); 
                                        if (addToCart) {
                                            addToCart(product);
                                        }
                                    }}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        backgroundColor: '#1A1A1A',
                                        color: '#FFFFFF',
                                        border: 'none',
                                        borderRadius: '0px', 
                                        fontSize: '0.75rem',
                                        fontWeight: '500',
                                        letterSpacing: '1px',
                                        textTransform: 'uppercase',
                                        cursor: 'pointer',
                                        marginTop: 'auto',
                                        transition: 'opacity 0.2s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                                >
                                    Add to Bag
                                </button>

                                {/* WISHLIST TOGGLE OVERLAY HEART */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation(); 
                                        if (toggleWishlist) {
                                            toggleWishlist(product);
                                        }
                                    }}
                                    style={{ 
                                        background: '#FFFFFF', 
                                        border: '1px solid #E5E5E5', 
                                        borderRadius: '50%',
                                        width: '32px',
                                        height: '32px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer', 
                                        position: 'absolute', 
                                        top: '10px', 
                                        right: '10px', 
                                        zIndex: 5,
                                        boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                                    }}
                                >
                                    <Heart 
                                        size={16} 
                                        fill={isWishlisted ? '#E76F51' : 'none'} 
                                        color={isWishlisted ? '#E76F51' : '#1A1A1A'} 
                                    />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ELEGANT MODAL DETAILED VIEW POPUP INTERFACE */}
            {selectedProduct && (
                <div style={{ 
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
                    backgroundColor: 'rgba(0,0,0,0.35)', display: 'flex', justifyContent: 'center', 
                    alignItems: 'center', zIndex: 9999 
                }} onClick={() => setSelectedProduct(null)}>
                    
                    <div style={{ 
                        backgroundColor: '#FFFFFF', width: '880px', maxWidth: '95%', padding: '40px', 
                        borderRadius: '0px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', 
                        position: 'relative', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' 
                    }} onClick={(e) => e.stopPropagation()}>
                        
                        <button 
                            onClick={() => setSelectedProduct(null)}
                            style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', color: '#1A1A1A' }}
                        >
                            &times;
                        </button>

                        {/* Image Pane Wrapper */}
                        <div style={{ width: '100%', aspectRatio: '3/4', backgroundColor: '#FAFAFA' }}>
                            <img 
                                src={getImageSrc(selectedProduct)} 
                                alt={selectedProduct.title} 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>

                        {/* RIGHT DETAIL COLUMN: Injected with comprehensive metadata parameters */}
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                                <span style={{ display: 'block', fontSize: '0.7rem', color: '#888888', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>
                                    {selectedProduct.category} Collection {selectedProduct.subCategory && ` / ${selectedProduct.subCategory}`}
                                </span>
                                <h2 style={{ margin: '0 0 12px 0', fontSize: '1.6rem', fontWeight: '300', letterSpacing: '0.5px', color: '#1A1A1A' }}>
                                    {selectedProduct.title}
                                </h2>
                                <div style={{ fontSize: '1.3rem', fontWeight: '400', color: '#1A1A1A', marginBottom: '20px' }}>
                                    ₹{selectedProduct.price}
                                </div>
                                
                                <h4 style={{ margin: '0 0 6px 0', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070' }}>Description</h4>
                                <p style={{ margin: '0 0 20px 0', fontSize: '0.85rem', color: '#555555', lineHeight: '1.6', fontWeight: '300' }}>
                                    {selectedProduct.description || "No description provided."}
                                </p>

                                {/* EXTENDED METADATA DETAILS (Sizes and Availability) */}
                                <div style={{ borderTop: '1px solid #F0F0F0', borderBottom: '1px solid #F0F0F0', padding: '15px 0', marginBottom: '25px', fontSize: '0.8rem' }}>
                                    <div style={{ marginBottom: '8px' }}>
                                        <strong style={{ fontWeight: '500' }}>Stock Status:</strong> {selectedProduct.stock > 0 ? `${selectedProduct.stock} units available` : 'Out of Stock'}
                                    </div>
                                    {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                                        <div>
                                            <strong style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Available Sizes:</strong>
                                            <div style={{ display: 'flex', gap: '6px' }}>
                                                {selectedProduct.sizes.map(size => (
                                                    <span key={size} style={{ border: '1px solid #E5E5E5', padding: '4px 10px', fontSize: '0.75rem' }}>{size}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* TWO-BUTTON ACTION BLOCK: Add to Bag vs Instant Direct Checkout Purchase */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <button 
                                    onClick={() => { if (addToCart) addToCart(selectedProduct); setSelectedProduct(null); }}
                                    style={{ width: '100%', padding: '12px', background: 'transparent', border: '1px solid #1A1A1A', color: '#1A1A1A', fontSize: '0.8rem', fontWeight: '500', letterSpacing: '1.5px', textTransform: 'uppercase', cursor: 'pointer' }}
                                >
                                    Add To Shopping Bag
                                </button>
                                <button 
                                    onClick={() => handleDirectInstantPurchase(selectedProduct)}
                                    style={{ width: '100%', padding: '12px', background: '#1A1A1A', color: '#FFFFFF', border: 'none', fontSize: '0.8rem', fontWeight: '500', letterSpacing: '1.5px', textTransform: 'uppercase', cursor: 'pointer' }}
                                >
                                    Buy It Now
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductListing;