import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [product, setProduct] = useState(location.state?.product || null);
    const [loading, setLoading] = useState(!location.state?.product);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            if (product && product._id === id) {
                return;
            }

            setLoading(true);
            setError('');

            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Unable to load product details');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const imageSrc = Array.isArray(product?.imageUrls)
        ? product.imageUrls[0]
        : product?.imageUrls || 'https://via.placeholder.com/500';

    const handleAddToCart = () => {
        if (window.addToCart && product) {
            window.addToCart(product);
        } else {
            alert('Cart system initializing... Item metadata tracked!');
        }
    };

    if (loading) {
        return <p style={{ textAlign: 'center' }}>Loading product details...</p>;
    }

    if (error) {
        return (
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
                <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>
                <button onClick={() => navigate('/products')} style={{ padding: '10px 16px', background: '#000', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    Back to Products
                </button>
            </div>
        );
    }

    if (!product) {
        return null;
    }

    const hasOffer = product.offerPrice && product.offerPrice < product.price;

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <button onClick={() => navigate('/products')} style={{ marginBottom: '20px', padding: '8px 14px', background: '#1e3a8a', color: '#fff', border: 'none', cursor: 'pointer' }}>
                ← Back to Products
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'start', background: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #e5e5e5' }}>
                <img
                    src={imageSrc}
                    alt={product.title}
                    style={{ width: '100%', maxHeight: '560px', objectFit: 'cover', borderRadius: '6px', background: '#f5f5f5' }}
                />

                <div>
                    <p style={{ color: '#666', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>{product.category}</p>
                    <h1 style={{ margin: '0 0 14px', fontSize: '2rem', lineHeight: '1.2' }}>{product.title}</h1>
                    <p style={{ color: '#555', lineHeight: '1.7', fontSize: '1rem', marginBottom: '18px' }}>{product.description}</p>

                    <div style={{ marginBottom: '18px' }}>
                        {hasOffer ? (
                            <>
                                <div style={{ textDecoration: 'line-through', color: '#999', fontSize: '1.1rem' }}>₹{product.price}</div>
                                <div style={{ color: '#c00', fontSize: '1.8rem', fontWeight: 'bold' }}>₹{product.offerPrice}</div>
                                <div style={{ color: 'green', fontWeight: 'bold', marginTop: '4px' }}>
                                    ({Math.round(((product.price - product.offerPrice) / product.price) * 100)}% OFF)
                                </div>
                            </>
                        ) : (
                            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>₹{product.price}</div>
                        )}
                    </div>

                    {product.sizes?.length ? (
                        <div style={{ marginBottom: '18px' }}>
                            <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Available Sizes</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {product.sizes.map((size) => (
                                    <span key={size} style={{ padding: '6px 10px', border: '1px solid #bbb', borderRadius: '4px', background: '#f7f7f7' }}>
                                        {size}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    <div style={{ display: 'grid', gap: '8px', marginBottom: '22px', color: '#444' }}>
                        <div><strong>Stock:</strong> {product.stock}</div>
                        <div><strong>Sub-category:</strong> {product.subCategory || 'General'}</div>
                    </div>

                    <button onClick={handleAddToCart} style={{ width: '100%', padding: '14px', background: '#000', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;