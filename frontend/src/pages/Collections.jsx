// frontend/src/pages/Collections.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Collections = () => {
    const categories = [
        { id: 1, name: "Men's Collection", path: "/products?category=Men", img: "https://via.placeholder.com/400x500" },
        { id: 2, name: "Women's Collection", path: "/products?category=Women", img: "https://via.placeholder.com/400x500" },
        { id: 3, name: "Kids Collection", path: "/products?category=Kids", img: "https://via.placeholder.com/400x500" },
        { id: 4, name: "Accessories", path: "/products?category=Accessories", img: "https://via.placeholder.com/400x500" }
    ];

    return (
        <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', fontFamily: '-apple-system, sans-serif' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>Our Collections</h2>
                <div style={{ width: '50px', height: '1px', backgroundColor: '#000', margin: '10px auto' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                {categories.map((cat) => (
                    <Link to={cat.path} key={cat.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', backgroundColor: '#f4f4f4' }}>
                            <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} />
                            <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'rgba(0,0,0,0.4)', padding: '15px', textAlign: 'center' }}>
                                <h3 style={{ color: '#fff', margin: 0, fontSize: '1.1rem', fontWeight: '400', letterSpacing: '1px' }}>{cat.name}</h3>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Collections;