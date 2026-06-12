import React, { useState, useEffect } from 'react'; 
import axios from 'axios'; 
 
const AdminDashboard = () => { 
    const [products, setProducts] = useState([]); 
    const [newProduct, setNewProduct] = useState({ 
        title: '', 
        description: '', 
        price: '', 
        imageUrls: '', 
        category: 'Men', 
        subCategory: 'General', 
        stock: 10 }); 
    const [loading, setLoading] = useState(true); 
 
    // Fetch master item inventory metrics list array node block 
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
 
    // Handle posting an administrative item insertion profile  
    const handleCreateProduct = async (e) => { 
        e.preventDefault(); 
        try { 
            const token = localStorage.getItem('token'); 
            const payload = { 
                ...newProduct, 
                price: Number(newProduct.price), 
                stock: Number(newProduct.stock), 
                subCategory: newProduct.category === 'Accessories' ? newProduct.subCategory : 'General',
                imageUrls: [newProduct.imageUrls || 'https://via.placeholder.com/200'] // Wrap string configuration array fields 
            }; 
 
            const config = { headers: { Authorization: `Bearer ${token}` } }; 
            await axios.post('http://localhost:5000/api/products', payload, config); 
             
            alert("Product inventory line created securely!"); 
            setNewProduct({ title: '', description: '', price: '', imageUrls: '', category: 'Men', subCategory: 'All', stock: 10 }); 
            fetchInventory(); // Reload visual data tables listing elements 
        } catch (err) { 
            alert(err.response?.data?.message || "Failed administrative collection injection parameters."); 
        } 
    }; 
 
    // Handle invoking deletion endpoint parameters profiles [cite: 20, 21] 
    const handleDeleteProduct = async (id) => { 
        if (!window.confirm("Are you sure you want to delete this listing?")) return; 
        try { 
            const token = localStorage.getItem('token'); 
            const config = { headers: { Authorization: `Bearer ${token}` } }; 
            await axios.delete(`http://localhost:5000/api/products/${id}`, config); 
             
            alert("Item erased from system collections."); 
            fetchInventory(); 
        } catch (err) { 
            alert("Administrative structural override failed verification workflows."); 
        } 
    }; 
 
    return ( 
        <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}> 
            <h2 style={{ borderBottom: '3px solid red', paddingBottom: '10px' }}>System Administration Module</h2> 
             
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px', marginTop: '30px' }}> 
                {/* Form to inject new products into database schemas  */} 
                <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '6px', border: '1px solid #ddd' }}> 
                    <h3 style={{ marginTop: 0 }}>Add New Clothing Item</h3> 
                    <form onSubmit={handleCreateProduct}> 
                        <label style={{ display: 'block', margin: '10px 0 5px' }}>Product Title</label> 
                        <input type="text" value={newProduct.title} required onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} /> 
                         
                        <label style={{ display: 'block', margin: '10px 0 5px' }}>Description</label> 
                        <textarea value={newProduct.description} required onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} style={{ width: '100%', padding: '8px', boxSizing: 'border-box', height: '60px' }} /> 
                         
                        <label style={{ display: 'block', margin: '10px 0 5px' }}>Price (₹)</label> 
                        <input type="number" value={newProduct.price} required onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} style={{ width: '100%', padding: '8px', boxSizing: 'borderbox' }} /> 
                         
                        <label style={{ display: 'block', margin: '10px 0 5px' }}>Image URL Location String</label> 
                        <input type="text" value={newProduct.imageUrls} onChange={(e) => setNewProduct({...newProduct, imageUrls: e.target.value})} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} placeholder="https://example.com/image.jpg" /> 
                         
                        <label style={{ display: 'block', margin: '10px 0 5px' }}>Catalog Category Group</label> 
                        <select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value, subCategory: 'All'})} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}> 
                            <option value="Men">Men</option> 
                            <option value="Women">Women</option> 
                            <option value="Kids">Kids</option> 
                            <option value="Accessories">Accessories</option> 
                        </select> 

                        {newProduct.category === 'Accessories' && (
                            <>
                                <label style={{ display: 'block', margin: '10px 0 5px' }}>Accessories Subcategory</label>
                                <select
                                    value={newProduct.subCategory || 'All'}
                                    onChange={(e) => setNewProduct({ ...newProduct, subCategory: e.target.value })}
                                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                                >
                                    <option value="Bags">Bags & Backpacks</option>
                                    <option value="Belts">Premium Leather Belts</option>
                                    <option value="Footwear">Footwear</option>
                                    <option value="Watches">Luxury Timepieces</option>
                                </select>
                            </>
                        )}
 
                        {newProduct.category === 'Accessories' && ( 
                            <> 
                                <label style={{ display: 'block', margin: '10px 0 5px' }}>Accessory Subtype</label>
                                <select 
                                    value={newProduct.subCategory} 
                                    onChange={(e) => setNewProduct({...newProduct, subCategory: e.target.value})} 
                                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                                >
                                    <option value="General">General</option> 
                                    <option value="Bags">Bags & Backpacks</option> 
                                    <option value="Belts">Premium Leather Belts</option> 
                                    <option value="Watches">Luxury Timepieces</option> 
                                    <option value="Footwear">Footwear</option> 
                                    <option value="Jewellery">Jewellery</option> 
                                </select> 
                            </> 
                        )} 
 
                        <button type="submit" style={{ width: '100%', marginTop: '20px', padding: '12px', background: 'red', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}> 
                            Commit to Master Catalog 
                        </button> 
                    </form> 
                </div> 
 
                {/* Display Table listing metadata rows for tracking operations */} 
                <div> 
                    <h3 style={{ marginTop: 0 }}>Active Store Catalog Inventory</h3> 
                    {loading ? <p>Loading data sets...</p> : ( 
                        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}> 
                            <thead> 
                                <tr style={{ background: '#eee', textAlign: 'left' }}> 
                                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>Item Name</th> 
                                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>Category</th> 
                                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>Subtype</th> 
                                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>Price</th> 
                                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>Control Options</th> 
                                </tr> 
                            </thead> 
                            <tbody> 
                                {products.map(product => ( 
                                    <tr key={product._id} style={{ borderBottom: '1px solid #ddd' }}> 
                                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{product.title}</td> 
                                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{product.category}</td> 
                                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{product.subCategory || '-'}</td> 
                                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>₹{product.price}</td> 
                                        <td style={{ padding: '10px', border: '1px solid #ddd' }}> 
                                            <button onClick={() => handleDeleteProduct(product._id)} style={{ padding: '5px 10px', background: 
'none', border: '1px solid red', color: 'red', cursor: 'pointer', 
borderRadius: '4px' }}> 
                                                Erase Item [cite: 20, 21] 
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