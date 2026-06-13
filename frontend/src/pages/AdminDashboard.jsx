// frontend/src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react'; 
import axios from 'axios'; 

const AdminDashboard = () => { 
    const [products, setProducts] = useState([]); 
    const [loading, setLoading] = useState(true); 

    // Preserved: Your specific layout parameters configurations
    const initialFormState = { 
        title: '', 
        description: '', 
        price: '', 
        imageUrls: '', 
        category: 'Men', 
        subCategory: 'General', 
        stock: 10,
        sizes: 'M, L, XL' 
    };

    const [newProduct, setNewProduct] = useState(initialFormState); 

    // Fetch master item inventory metrics list
    const fetchInventory = async () => { 
        try { 
            const res = await axios.get('http://localhost:5000/api/products'); 
            setProducts(res.data); 
        } catch (err) { 
            console.error("Dashboard engine failed parsing state list arrays.", err); 
        } finally { 
            setLoading(false); 
        } 
    }; 

    useEffect(() => { 
        fetchInventory(); 
    }, []); 

    const handleCreateProduct = async (e) => { 
        e.preventDefault(); 
        try { 
            const token = localStorage.getItem('token'); 
            
            // Preserved: Your size checking logic
            const sizesArray = ['Men', 'Women'].includes(newProduct.category) && newProduct.sizes
                ? newProduct.sizes.split(',').map(sz => sz.trim().toUpperCase()).filter(Boolean)
                : [];

            const payload = {
                ...newProduct,
                price: Number(newProduct.price),
                stock: Number(newProduct.stock),
                imageUrls: newProduct.imageUrls.trim() 
                    ? [newProduct.imageUrls.trim()] 
                    : ['https://via.placeholder.com/200'],
                subCategory: newProduct.subCategory || 'General',
                sizes: sizesArray 
            };

            const config = { 
                headers: { 
                    'Authorization': `Bearer ${token}`, 
                    'Content-Type': 'application/json' 
                } 
            }; 

            await axios.post('http://localhost:5000/api/products', payload, config); 
             
            alert("Product inventory line created securely!"); 
            setNewProduct(initialFormState); 
            fetchInventory(); 
        } catch (err) { 
            alert(err.response?.data?.message || "Failed administrative collection injection parameters."); 
        } 
    };

    const handleDeleteProduct = async (id) => { 
        if (!window.confirm("Are you sure you want to delete this listing completely from the database?")) return; 
        try { 
            const token = localStorage.getItem('token'); 
            const config = { headers: { 'Authorization': `Bearer ${token}` } }; 
            
            const res = await axios.delete(`http://localhost:5000/api/products/${id}`, config); 
             
            alert(res.data?.message || "Item erased successfully from system collections."); 
            fetchInventory(); 
        } catch (err) { 
            console.error("Delete Error details:", err);
            alert(err.response?.data?.message || "Administrative structural override failed verification workflows."); 
        } 
    }; 

    // Preserved: Your custom subcategory routing array values
    const getSubcategories = () => {
        switch (newProduct.category) {
            case 'Accessories':
                return ['General', 'Jewellery', 'Belts', 'Bags', 'Watches', 'Footwear'];
            case 'Kids':
                return ['Infants (0-2 Yrs)', 'Boys Clothing', 'Girls Clothing', 'Toys & Games'];
            case 'Men':
            case 'Women':
            default:
                return ['General'];
        }
    };

    return ( 
        <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', backgroundColor: '#FFFFFF' }}> 
             
            {/* Elegant, Low-Profile Dashboard Title Block */}
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h2 style={{ 
                    fontSize: '1.8rem', 
                    fontWeight: '300', 
                    letterSpacing: '3px', 
                    textTransform: 'uppercase',
                    color: '#1A1A1A',
                    margin: '0 0 10px 0'
                }}>
                    System Administration
                </h2>
                <p style={{ color: '#707070', fontSize: '0.85rem', letterSpacing: '0.5px', margin: 0 }}>
                    Manage your live product catalog inventory workspace.
                </p>
                <div style={{ width: '60px', height: '1px', backgroundColor: '#1A1A1A', margin: '20px auto 0 auto' }} />
            </div>
             
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: '50px', marginTop: '40px', alignItems: 'start' }}> 
                
                {/* Minimalist Product Insertion Card Panel */} 
                <div style={{ backgroundColor: '#FFFFFF', padding: '30px 25px', border: '1px solid #E5E5E5', borderRadius: '0px' }}> 
                    <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase', color: '#1A1A1A', textAlign: 'center' }}>
                        Add New Item
                    </h3> 
                    
                    <form onSubmit={handleCreateProduct}> 
                        
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Product Title</label> 
                            <input type="text" value={newProduct.title} required onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', fontSize: '0.85rem' }} /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Price (₹)</label> 
                            <input type="number" value={newProduct.price} required onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', fontSize: '0.85rem' }} /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Image URL Location String</label> 
                            <input type="text" value={newProduct.imageUrls} onChange={(e) => setNewProduct({...newProduct, imageUrls: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', fontSize: '0.85rem' }} placeholder="https://example.com/image.jpg" /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Stock Quantity</label> 
                            <input type="number" value={newProduct.stock} required onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', fontSize: '0.85rem' }} /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Description</label> 
                            <textarea value={newProduct.description} required onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', height: '70px', fontSize: '0.85rem', resize: 'none' }} /> 
                        </div>
                         
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Catalog Category Group</label>
                            <select 
                                value={newProduct.category} 
                                onChange={(e) => {
                                    const nextCategory = e.target.value;
                                    const defaultSub = nextCategory === 'Kids' ? 'Infants (0-2 Yrs)' : 'General';
                                    setNewProduct({ ...newProduct, category: nextCategory, subCategory: defaultSub, sizes: '' });
                                }} 
                                style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer' }}
                            >
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Kids">Kids</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>

                        {['Accessories', 'Kids'].includes(newProduct.category) && (
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>{newProduct.category} Subtype Selection</label>
                                <select 
                                    value={newProduct.subCategory} 
                                    onChange={(e) => setNewProduct({ ...newProduct, subCategory: e.target.value })} 
                                    style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer' }}
                                >
                                    {getSubcategories().map((sub) => (
                                        <option key={sub} value={sub}>{sub}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {['Men', 'Women'].includes(newProduct.category) && (
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Available Sizes (Comma Separated)</label> 
                                <input 
                                    type="text" 
                                    value={newProduct.sizes} 
                                    onChange={(e) => setNewProduct({...newProduct, sizes: e.target.value})} 
                                    style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', borderRadius: '0px', boxSizing: 'border-box', fontSize: '0.85rem' }} 
                                    placeholder="e.g., M, L, XL" 
                                /> 
                            </div>
                        )}

                        <button type="submit" style={{ 
                            width: '100%', 
                            padding: '12px', 
                            background: '#1A1A1A', 
                            color: '#fff', 
                            border: 'none', 
                            borderRadius: '0px', 
                            cursor: 'pointer', 
                            fontSize: '0.8rem',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            fontWeight: '500',
                            transition: 'opacity 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                            Commit to Master Catalog
                        </button>
                    </form> 
                </div> 
 
                {/* Minimalist Catalog Inventory Table Panel */} 
                <div style={{ border: '1px solid #E5E5E5', padding: '25px', backgroundColor: '#FFFFFF' }}> 
                    <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase', color: '#1A1A1A', textAlign: 'center' }}>
                        Active Store Catalog Inventory
                    </h3> 
                    {loading ? <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#707070', fontStyle: 'italic' }}>Loading data sets...</p> : ( 
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}> 
                            <thead> 
                                <tr style={{ borderBottom: '1px solid #1A1A1A', textAlign: 'left' }}> 
                                    <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Item Name</th> 
                                    <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Category</th> 
                                    <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Subtype</th> 
                                    <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Price</th> 
                                    <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px', textAlign: 'right' }}>Options</th> 
                                </tr> 
                            </thead> 
                            <tbody> 
                                {products.map(product => ( 
                                    <tr key={product._id} style={{ borderBottom: '1px solid #F0F0F0' }}> 
                                        <td style={{ padding: '12px 8px', color: '#1A1A1A' }}>{product.title}</td> 
                                        <td style={{ padding: '12px 8px', color: '#707070' }}>{product.category}</td> 
                                        <td style={{ padding: '12px 8px', color: '#707070' }}>{product.subCategory || '-'}</td> 
                                        <td style={{ padding: '12px 8px', color: '#1A1A1A', fontWeight: '500' }}>₹{product.price}</td> 
                                        <td style={{ padding: '12px 8px', textAlign: 'right' }}> 
                                            <button 
                                                onClick={() => handleDeleteProduct(product._id)} 
                                                style={{ 
                                                    padding: '4px 10px', 
                                                    background: 'none', 
                                                    border: '1px solid #E5E5E5', 
                                                    color: '#E76F51', 
                                                    cursor: 'pointer', 
                                                    borderRadius: '0px',
                                                    fontSize: '0.75rem',
                                                    letterSpacing: '0.5px',
                                                    textTransform: 'uppercase',
                                                    transition: 'all 0.2s ease'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = '#1A1A1A';
                                                    e.currentTarget.style.color = '#FFFFFF';
                                                    e.currentTarget.style.borderColor = '#1A1A1A';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'transparent';
                                                    e.currentTarget.style.color = '#E76F51';
                                                    e.currentTarget.style.borderColor = '#E5E5E5';
                                                }}
                                            > 
                                                Erase 
                                            </button> 
                                        </td> 
                                    </tr> 
                                ))} 
                            </tbody> 
                        </table> 
                    )} 
                </div> 
            </div> 
        </div> 
    ); 
}; 

export default AdminDashboard;