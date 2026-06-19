// frontend/src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react'; 
import axios from 'axios'; 

const AdminDashboard = () => { 
    // State metrics declarations
    const [products, setProducts] = useState([]); 
    const [loading, setLoading] = useState(true); 
    const [activeTab, setActiveTab] = useState('view'); // Toggle state tracking: 'view' or 'add'
    const [editingProduct, setEditingProduct] = useState(null); // Active item being edited (null = closed modal)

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
            loading && setLoading(false); 
        } 
    }; 

    useEffect(() => { 
        fetchInventory(); 
    }, []); 

    // Handle Adding New Product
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
            setActiveTab('view'); // Safely switch admin view back to list display
        } catch (err) { 
            alert(err.response?.data?.message || "Failed administrative collection injection parameters."); 
        } 
    };
    // Handle Editing Live Product
    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            
            // Fixed: Safely parse sizes whether it's an array from the DB or a comma-separated string from the input
            let editSizesArray = [];
            if (editingProduct.sizes) {
                if (typeof editingProduct.sizes === 'string') {
                    editSizesArray = editingProduct.sizes.split(',').map(sz => sz.trim().toUpperCase()).filter(Boolean);
                } else if (Array.isArray(editingProduct.sizes)) {
                    editSizesArray = editingProduct.sizes;
                }
            }

            // Fixed: Ensure imageUrls maps correctly into an array without causing undefined crashes
            let finalImages = ['https://via.placeholder.com/200'];
            if (editingProduct.imageUrls) {
                if (Array.isArray(editingProduct.imageUrls)) {
                    finalImages = editingProduct.imageUrls;
                } else if (typeof editingProduct.imageUrls === 'string' && editingProduct.imageUrls.trim()) {
                    finalImages = editingProduct.imageUrls.split(',').map(url => url.trim()).filter(Boolean);
                }
            }

            const payload = {
                ...editingProduct,
                price: Number(editingProduct.price),
                stock: Number(editingProduct.stock),
                imageUrls: finalImages,
                sizes: editSizesArray
            };

            const config = { 
                headers: { 
                    'Authorization': `Bearer ${token}`, 
                    'Content-Type': 'application/json' 
                } 
            };

            await axios.put(`http://localhost:5000/api/products/${editingProduct._id}`, payload, config);
            alert("Product update committed safely to backend engine!");
            setEditingProduct(null); // Disengage editing viewport model context state
            fetchInventory();
        } catch (err) {
            alert(err.response?.data?.message || "Failed administrative collection update parameters.");
        }
    };


    // Handle Deleting Product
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
    const getSubcategories = (currentCategory) => {
        switch (currentCategory) {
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
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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

            {/* Navigation Toggles (High-Level Tab Selectors) */}
            <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
                <button 
                    onClick={() => setActiveTab('view')}
                    style={{
                        padding: '10px 24px',
                        backgroundColor: activeTab === 'view' ? '#1A1A1A' : 'transparent',
                        color: activeTab === 'view' ? '#FFFFFF' : '#707070',
                        border: '1px solid #1A1A1A',
                        fontSize: '0.75rem',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                    }}
                >
                    View Collections
                </button>
                <button 
                    onClick={() => setActiveTab('add')}
                    style={{
                        padding: '10px 24px',
                        backgroundColor: activeTab === 'add' ? '#1A1A1A' : 'transparent',
                        color: activeTab === 'add' ? '#FFFFFF' : '#707070',
                        border: '1px solid #1A1A1A',
                        fontSize: '0.75rem',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                    }}
                >
                    Add New Product
                </button>
            </div>

            <hr style={{ border: 'none', height: '1px', backgroundColor: '#E5E5E5', marginBottom: '40px' }} />
             
            {/* ----------------- PART A: ADD PRODUCT VIEW ----------------- */}
            {activeTab === 'add' && (
                <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#FFFFFF', padding: '30px 25px', border: '1px solid #E5E5E5' }}> 
                    <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase', color: '#1A1A1A', textAlign: 'center' }}>
                        Add New Item
                    </h3> 
                    
                    <form onSubmit={handleCreateProduct}> 
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Product Title</label> 
                            <input type="text" value={newProduct.title} required onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Price (₹)</label> 
                            <input type="number" value={newProduct.price} required onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Image URL Location String</label> 
                            <input type="text" value={newProduct.imageUrls} onChange={(e) => setNewProduct({...newProduct, imageUrls: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} placeholder="https://example.com/image.jpg" /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Stock Quantity</label> 
                            <input type="number" value={newProduct.stock} required onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} /> 
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Description</label> 
                            <textarea value={newProduct.description} required onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', height: '70px', fontSize: '0.85rem', resize: 'none', boxSizing: 'border-box' }} /> 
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
                                style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer', boxSizing: 'border-box' }}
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
                                    style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer', boxSizing: 'border-box' }}
                                >
                                    {getSubcategories(newProduct.category).map((sub) => (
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
                                    style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} 
                                    placeholder="e.g., M, L, XL" 
                                /> 
                            </div>
                        )}

                        <button type="submit" style={{ 
                            width: '100%', padding: '12px', background: '#1A1A1A', color: '#fff', border: 'none', 
                            cursor: 'pointer', fontSize: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: '500'
                        }}>
                            Commit to Master Catalog
                        </button>
                    </form> 
                </div>
            )}
 
            {/* ----------------- PART B: ACTIVE VIEW PANEL + INCLUDED EDIT WORKFLOW ----------------- */} 
            {activeTab === 'view' && (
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
                                        <td style={{ padding: '12px 8px', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}> 
                                            
                                            {/* Action Set 1: Edit Modal Launcher Button */}
                                            <button 
                                                onClick={() => setEditingProduct({
                                                    ...product,
                                                    imageUrls: Array.isArray(product.imageUrls) ? product.imageUrls.join(', ') : product.imageUrls,
                                                    sizes: Array.isArray(product.sizes) ? product.sizes.join(', ') : product.sizes
                                                })} 
                                                style={{ 
                                                    padding: '4px 10px', background: 'none', border: '1px solid #E5E5E5', 
                                                    color: '#007BFF', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase'
                                                }}
                                            > 
                                                Edit 
                                            </button>

                                            {/* Action Set 2: Erase Entry */}
                                            <button 
                                                onClick={() => handleDeleteProduct(product._id)} 
                                                style={{ 
                                                    padding: '4px 10px', background: 'none', border: '1px solid #E5E5E5', 
                                                    color: '#E76F51', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase'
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

                    {/* --- INCLUDED EDIT OVERLAY COMPONENT WITHIN VIEW CONTEXT --- */}
                    {editingProduct && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                            backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                        }}>
                            <div style={{ backgroundColor: '#FFFFFF', padding: '30px', border: '1px solid #1A1A1A', width: '450px', maxHeight: '90vh', overflowY: 'auto' }}>
                                <h4 style={{ marginTop: 0, marginBottom: '20px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    Modify Product Parameters
                                </h4>
                                <form onSubmit={handleUpdateProduct}>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Title</label>
                                        <input type="text" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.title} onChange={(e) => setEditingProduct({...editingProduct, title: e.target.value})} required />
                                    </div>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Price (₹)</label>
                                        <input type="number" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.price} onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})} required />
                                    </div>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Stock Quantity</label>
                                        <input type="number" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.stock} onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})} required />
                                    </div>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Image URL Location</label>
                                        <input type="text" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.imageUrls} onChange={(e) => setEditingProduct({...editingProduct, imageUrls: e.target.value})} />
                                    </div>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Description</label>
                                        <textarea style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', height: '60px', resize: 'none', boxSizing: 'border-box' }} value={editingProduct.description} onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})} required />
                                    </div>

                                    {['Men', 'Women'].includes(editingProduct.category) && (
                                        <div style={{ marginBottom: '20px' }}>
                                            <label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Sizes (Comma Separated)</label>
                                            <input type="text" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.sizes} onChange={(e) => setEditingProduct({...editingProduct, sizes: e.target.value})} />
                                        </div>
                                    )}

                                    <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                                        <button type="submit" style={{ flex: 1, padding: '10px', background: '#1A1A1A', color: '#FFFFFF', border: 'none', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase' }}>Save Changes</button>
                                        <button type="button" onClick={() => setEditingProduct(null)} style={{ flex: 1, padding: '10px', background: '#FFFFFF', color: '#1A1A1A', border: '1px solid #E5E5E5', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase' }}>Cancel</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div> 
    ); 
}; 

export default AdminDashboard;