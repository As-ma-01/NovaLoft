import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error('Error loading product:', err);
                setError('Unable to load this product.');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const getImageSrc = () => {
        if (!product) return 'https://via.placeholder.com/400';
        if (Array.isArray(product.imageUrls)) return product.imageUrls[0] || 'https://via.placeholder.com/400';
        return product.imageUrls || 'https://via.placeholder.com/400';
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '80px 20px' }}>Loading product details...</div>;
    if (error) return <div style={{ textAlign: 'center', padding: '80px 20px', color: 'red' }}>{error}</div>;
    if (!product) return <div style={{ textAlign: 'center', padding: '80px 20px' }}>Product not found.</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <Link to="/products" style={{ display: 'inline-block', marginBottom: '20px', color: '#000', textDecoration: 'none', fontWeight: 'bold' }}>&larr; Back to products</Link>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px', alignItems: 'start' }}>
                <div>
                    <img
                        src={getImageSrc()}
                        alt={product.title}
                        style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: '8px' }}
                    />
                </div>

                <div>
                    <h1 style={{ margin: 0, fontSize: '2rem' }}>{product.title}</h1>
                    <p style={{ color: '#555', margin: '16px 0', lineHeight: '1.75' }}>{product.description}</p>
                    <p style={{ fontSize: '1.6rem', fontWeight: '800', margin: '20px 0' }}>₹{product.price}</p>
                    {product.offerPrice && (
                        <p style={{ color: 'green', fontWeight: '700', marginBottom: '20px' }}>Offer Price: ₹{product.offerPrice}</p>
                    )}
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                        {product.sizes && product.sizes.length > 0 && product.sizes.map((size) => (
                            <span key={size} style={{ padding: '8px 12px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '0.95rem' }}>{size}</span>
                        ))}
                    </div>
                    <button
                        onClick={() => addToCart(product)}
                        style={{
                            background: '#000',
                            color: '#fff',
                            border: 'none',
                            padding: '14px 22px',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            width: '100%',
                            maxWidth: '260px',
                        }}
                    >
                        Add to Cart
                    </button>
                    <div style={{ marginTop: '30px', color: '#777' }}>
                        <p><strong>Category:</strong> {product.category || 'General'}</p>
                        {product.subCategory && <p><strong>Subcategory:</strong> {product.subCategory}</p>}
                        <p><strong>Stock:</strong> {product.stock ?? 'N/A'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
