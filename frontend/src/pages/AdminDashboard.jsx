import React, { useState, useEffect } from 'react'; 
import axios from 'axios'; 

const AdminDashboard = () => { 
    // State metrics declarations
    const [products, setProducts] = useState([]); 
    const [orders, setOrders] = useState([]); // Tracks master system order payloads
    const [users, setUsers] = useState([]); // Tracks user database profiles
    const [loading, setLoading] = useState(true); 
    const [activeTab, setActiveTab] = useState('view'); // Toggle state tracking: 'view', 'add', 'orders', or 'users'
    const [editingProduct, setEditingProduct] = useState(null); // Active item being edited (null = closed modal)

    // Preserved Layout Field Parameter Blocks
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

    // Synchronize catalog assets, user transactions, and master profiles simultaneously
    const fetchMasterData = async (isInitial = false) => { 
        try { 
            if (isInitial) {
                setLoading(true);
            }
            const token = localStorage.getItem('token');
            const config = { headers: { 'Authorization': `Bearer ${token}` } };

            // Fetch Products
            const resProducts = await axios.get('http://localhost:5000/api/products'); 
            setProducts(resProducts.data); 

            // Fetch Secure Admin Orders
            const resOrders = await axios.get('http://localhost:5000/api/orders/all', config);
            setOrders(resOrders.data);

            // Fetch Secure Admin User Accounts Stream
            const resUsers = await axios.get('http://localhost:5000/api/users', config);
            setUsers(resUsers.data);
        } catch (err) { 
            console.error("Dashboard metric parser layer connection exception:", err); 
        } finally { 
            if (isInitial) {
                setLoading(false); 
            }
        } 
    }; 

    useEffect(() => { 
        fetchMasterData(true); // Show loading screen ONLY on initial mount
    }, []); 

    // Helper: Compute live item metric counts across customer receipts
    const getProductMetrics = (product) => {
        let orderCount = 0;
        let unitsSold = 0;

        orders.forEach(order => {
            order.orderItems?.forEach(item => {
                const isIdMatch = item.product === product._id;
                const isTitleMatch = item.title?.trim().toLowerCase() === product.title?.trim().toLowerCase();
                
                if (isIdMatch || isTitleMatch) {
                    orderCount += 1;
                    unitsSold += item.quantity;
                }
            });
        });

        return { 
            orderCount, 
            unitsSold, 
            totalRevenue: unitsSold * parseFloat(product.price || 0) 
        };
    };

    // USER CONTROL ACTIONS (BAN & UNBAN USERS)
    const handleToggleBan = async (userId) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            
            const res = await axios.put(`http://localhost:5000/api/users/${userId}/ban`, {}, config);
            alert(res.data.message);
            
            await fetchMasterData(false);
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update user privilege state.");
        }
    };

    // USER CONTROL ACTIONS (DELETE USERS)
    const handleDeleteUser = async (userId) => {
        if (!window.confirm("Permanently delete this user profile?")) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            
            const res = await axios.delete(`http://localhost:5000/api/users/${userId}`, config);
            alert(res.data.message);
            
            await fetchMasterData(false);
        } catch (err) {
            alert(err.response?.data?.message || "Failed to erase user profile resource.");
        }
    };

    // LIVE LOGISTICS MANAGEMENT: UPDATE ORDER STATE CHANGES REAL-TIME
    const handleUpdateStatus = async (orderId, targetStatus) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } };
            
            await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status: targetStatus }, config);
            
            await fetchMasterData(false);
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update tracking profile indices.");
        }
    };

    // ADMINISTRATIVE OVERRIDE DELETION HANDLER FOR ORDERS
    const handleAdminDeleteOrder = async (orderId) => {
        if (window.confirm("CRITICAL WARNING: Force delete this order permanently from database records?")) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'Authorization': `Bearer ${token}` } };

                await axios.delete(`http://localhost:5000/api/orders/${orderId}`, config);
                setOrders(prevOrders => prevOrders.filter(o => o._id !== orderId));
            } catch (err) {
                alert(err.response?.data?.message || "Failed to process the admin deletion request.");
            }
        }
    };

    // Handle Adding New Product
    const handleCreateProduct = async (e) => { 
        e.preventDefault(); 
        try { 
            const token = localStorage.getItem('token'); 
            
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
            setNewProduct(initialFormState); 
            await fetchMasterData(false); 
            setActiveTab('view'); 
        } catch (err) { 
            alert(err.response?.data?.message || "Failed administrative collection injection parameters."); 
        } 
    };

    // Handle Editing Live Product (Optimized for fluid UI state updates)
    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        
        // 1. Instantly close overlay modal viewport to provide responsive feel
        const completeBackupCopy = editingProduct;
        setEditingProduct(null);

        try {
            const token = localStorage.getItem('token');
            
            const editSizesArray = ['Men', 'Women'].includes(completeBackupCopy.category) && completeBackupCopy.sizes
                ? typeof completeBackupCopy.sizes === 'string' 
                    ? completeBackupCopy.sizes.split(',').map(sz => sz.trim().toUpperCase()).filter(Boolean)
                    : completeBackupCopy.sizes
                : [];

            const payload = {
                ...completeBackupCopy,
                price: Number(completeBackupCopy.price),
                stock: Number(completeBackupCopy.stock),
                imageUrls: Array.isArray(completeBackupCopy.imageUrls) 
                    ? completeBackupCopy.imageUrls 
                    : [completeBackupCopy.imageUrls.trim()],
                sizes: editSizesArray
            };

            const config = { 
                headers: { 
                    'Authorization': `Bearer ${token}`, 
                    'Content-Type': 'application/json' 
                } 
            };

            // 2. Perform silent database commit update pipeline 
            await axios.put(`http://localhost:5000/api/products/${completeBackupCopy._id}`, payload, config);
            
            // 3. Silently fetch background context nodes without resetting active layout panels
            await fetchMasterData(false);
        } catch (err) {
            // Rollback visual node matrix safely if pipeline triggers an error
            setEditingProduct(completeBackupCopy);
            alert(err.response?.data?.message || "Failed to update item.");
        }
    };

    // Handle Deleting Product
    const handleDeleteProduct = async (id) => { 
        if (!window.confirm("Are you sure you want to delete this listing completely from the database?")) return; 
        try { 
            const token = localStorage.getItem('token'); 
            const config = { headers: { 'Authorization': `Bearer ${token}` } }; 
            
            await axios.delete(`http://localhost:5000/api/products/${id}`, config); 
            await fetchMasterData(false); 
        } catch (err) { 
            alert(err.response?.data?.message || "Administrative override failure."); 
        } 
    }; 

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
        <div style={{ maxWidth: '1350px', margin: '40px auto', padding: '0 20px', backgroundColor: '#FFFFFF' }}> 
             
            {/* Elegant Title Block */}
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '300', letterSpacing: '3px', textTransform: 'uppercase', color: '#1A1A1A', margin: '0 0 10px 0' }}>
                    System Administration
                </h2>
                <p style={{ color: '#707070', fontSize: '0.85rem', letterSpacing: '0.5px', margin: 0 }}>
                    Manage live inventory, view customer activity metrics, and manage user accounts.
                </p>
                <div style={{ width: '60px', height: '1px', backgroundColor: '#1A1A1A', margin: '20px auto 0 auto' }} />
            </div>

            {/* Navigation Tab Menu Control Panel */}
            <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                {[
                    { id: 'view', label: 'View Collections' },
                    { id: 'add', label: 'Add New Product' },
                    { id: 'orders', label: 'Customer Order Stream' },
                    { id: 'users', label: 'User Accounts Matrix' }
                ].map((tab) => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: activeTab === tab.id ? '#1A1A1A' : 'transparent',
                            color: activeTab === tab.id ? '#FFFFFF' : '#707070',
                            border: '1px solid #1A1A1A',
                            fontSize: '0.72rem',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            fontWeight: '500',
                            cursor: 'pointer'
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <hr style={{ border: 'none', height: '1px', backgroundColor: '#E5E5E5', marginBottom: '40px' }} />
             
            {loading ? (
                <p style={{ textAlign: 'center', fontSize: '0.85rem', fontStyle: 'italic', color: '#707070' }}>Processing master system streams...</p>
            ) : (
                <>
                    {/* ----------------- TAB 1: VIEW PRODUCTS catalog with metrics ----------------- */}
                    {activeTab === 'view' && (
                        <div style={{ border: '1px solid #E5E5E5', padding: '25px', backgroundColor: '#FFFFFF' }}> 
                            <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase', color: '#1A1A1A', textAlign: 'center' }}>
                                Active Store Catalog Inventory
                            </h3> 
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}> 
                                <thead> 
                                    <tr style={{ borderBottom: '1px solid #1A1A1A', textAlign: 'left' }}> 
                                        <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Item Name</th> 
                                        <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Category</th> 
                                        <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px' }}>Base Price</th> 
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#B08010', letterSpacing: '1px', textAlign: 'center', backgroundColor: '#FAF9F5' }}>Orders Placed</th> 
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#108040', letterSpacing: '1px', textAlign: 'center', backgroundColor: '#F5FAF6' }}>Total Units Sold</th>
                                        <th style={{ padding: '12px 8px', fontWeight: '500', color: '#707070', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px', textAlign: 'right' }}>Options</th> 
                                    </tr> 
                                </thead> 
                                <tbody> 
                                    {products.map(product => {
                                        const metrics = getProductMetrics(product);
                                        return ( 
                                            <tr key={product._id} style={{ borderBottom: '1px solid #F0F0F0' }}> 
                                                <td style={{ padding: '12px 8px', color: '#1A1A1A', fontWeight: '500' }}>{product.title}</td> 
                                                <td style={{ padding: '12px 8px', color: '#707070' }}>{product.category} ({product.subCategory || 'General'})</td> 
                                                <td style={{ padding: '12px 8px', color: '#1A1A1A' }}>₹{product.price}</td> 
                                                <td style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 'bold', color: '#B08010', backgroundColor: '#FAF9F5' }}>{metrics.orderCount}</td> 
                                                <td style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 'bold', color: '#108040', backgroundColor: '#F5FAF6' }}>{metrics.unitsSold} units</td> 
                                                <td style={{ padding: '12px 8px', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}> 
                                                    <button 
                                                        onClick={() => setEditingProduct({
                                                            ...product,
                                                            imageUrls: Array.isArray(product.imageUrls) ? product.imageUrls.join(', ') : product.imageUrls,
                                                            sizes: Array.isArray(product.sizes) ? product.sizes.join(', ') : product.sizes
                                                        })} 
                                                        style={{ padding: '4px 10px', background: 'none', border: '1px solid #E5E5E5', color: '#007BFF', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase' }}
                                                    > 
                                                        Edit 
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteProduct(product._id)} 
                                                        style={{ padding: '4px 10px', background: 'none', border: '1px solid #E5E5E5', color: '#E76F51', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase' }}
                                                    > 
                                                        Delete 
                                                    </button> 
                                                </td> 
                                            </tr> 
                                        )
                                    })} 
                                </tbody> 
                            </table> 
                        </div>
                    )}

                    {/* ----------------- TAB 2: REGISTER NEW ITEM FORM ----------------- */}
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
                                        onChange={(e) => { const nextCat = e.target.value; setNewProduct({ ...newProduct, category: nextCat, subCategory: nextCat === 'Kids' ? 'Infants (0-2 Yrs)' : 'General', sizes: '' }); }} 
                                        style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer', boxSizing: 'border-box' }}
                                    >
                                        <option value="Men">Men</option><option value="Women">Women</option><option value="Kids">Kids</option><option value="Accessories">Accessories</option>
                                    </select>
                                </div>
                                {['Accessories', 'Kids'].includes(newProduct.category) && (
                                    <div style={{ marginBottom: '16px' }}>
                                        <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>{newProduct.category} Subtype Selection</label>
                                        <select value={newProduct.subCategory} onChange={(e) => setNewProduct({ ...newProduct, subCategory: e.target.value })} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', fontSize: '0.85rem', cursor: 'pointer', boxSizing: 'border-box' }}>
                                            {getSubcategories(newProduct.category).map(sub => <option key={sub} value={sub}>{sub}</option>)}
                                        </select>
                                    </div>
                                )}
                                {['Men', 'Women'].includes(newProduct.category) && (
                                    <div style={{ marginBottom: '24px' }}>
                                        <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#707070', marginBottom: '6px' }}>Available Sizes (Comma Separated)</label> 
                                        <input type="text" value={newProduct.sizes} onChange={(e) => setNewProduct({...newProduct, sizes: e.target.value})} style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} placeholder="e.g., M, L, XL" /> 
                                    </div>
                                )}
                                <button type="submit" style={{ width: '100%', padding: '12px', background: '#1A1A1A', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: '500' }}>Commit to Master Catalog</button>
                            </form> 
                        </div>
                    )}

                    {/* ----------------- TAB 3: CUSTOMER ORDER STREAM & OPERATIONAL CONTROLS ----------------- */}
                    {activeTab === 'orders' && (
                        <div style={{ border: '1px solid #E5E5E5', padding: '25px', backgroundColor: '#FFFFFF' }}>
                            <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase', color: '#1A1A1A', textAlign: 'center' }}>
                                Customer Order Stream Records
                            </h3> 
                            {orders.length === 0 ? (
                                <p style={{ textAlign: 'center', color: '#707070', fontStyle: 'italic' }}>No active customer orders cataloged in database cluster yet.</p>
                            ) : (
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid #1A1A1A', textAlign: 'left' }}>
                                            <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>Order ID</th>
                                            <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>User / Customer Account</th>
                                            <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>Purchased Line Items</th>
                                            <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070', textAlign: 'right' }}>Revenue Generated</th>
                                            <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#1A1A1A', textAlign: 'right' }}>Logistics Status Tracking / Control</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map(order => (
                                            <tr key={order._id} style={{ borderBottom: '1px solid #F0F0F0' }}>
                                                <td style={{ padding: '12px 8px', fontFamily: 'monospace', fontSize: '0.8rem', color: '#444' }}>{order._id}</td>
                                                <td style={{ padding: '12px 8px' }}>
                                                    <div style={{ fontWeight: '500', color: '#1A1A1A' }}>{order.user?.username || 'Guest/Deleted User'}</div>
                                                    <div style={{ fontSize: '0.75rem', color: '#707070' }}>{order.user?.email || '-'}</div>
                                                </td>
                                                <td style={{ padding: '12px 8px', color: '#555' }}>
                                                    {order.orderItems?.map((item, idx) => (
                                                        <div key={idx} style={{ fontSize: '0.8rem', margin: '2px 0' }}>
                                                            • {item.title || item.name} <span style={{ color: '#888' }}>({item.quantity}x @ ₹{item.price})</span>
                                                        </div>
                                                    ))}
                                                </td>
                                                <td style={{ padding: '12px 8px', textAlign: 'right', fontWeight: 'bold', color: '#1A1A1A', fontSize: '0.9rem' }}>₹{order.totalPrice?.toFixed(2)}</td>
                                                <td style={{ padding: '12px 8px', textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                                                    <select 
                                                        value={order.status || 'Processing'} 
                                                        onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                                                        style={{ padding: '6px 12px', border: '1px solid #E5E5E5', backgroundColor: '#FFFFFF', fontSize: '0.78rem', cursor: 'pointer' }}
                                                    >
                                                        <option value="Processing">Processing</option>
                                                        <option value="Shipped">Shipped</option>
                                                        <option value="Delivered">Delivered</option>
                                                        <option value="Cancelled">Cancelled</option>
                                                    </select>
                                                    <button 
                                                        onClick={() => handleAdminDeleteOrder(order._id)} 
                                                        style={{ 
                                                            background: '#d32f2f', 
                                                            color: '#fff', 
                                                            border: 'none', 
                                                            padding: '6px 12px', 
                                                            borderRadius: '4px', 
                                                            cursor: 'pointer', 
                                                            fontSize: '0.75rem',
                                                            textTransform: 'uppercase',
                                                            fontWeight: '500'
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    {/* ----------------- TAB 4: USER ACCOUNTS MATRIX & MANAGEMENT ----------------- */}
                    {activeTab === 'users' && (
                        <div style={{ border: '1px solid #E5E5E5', padding: '25px', backgroundColor: '#FFFFFF' }}>
                            <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase', color: '#1A1A1A', textAlign: 'center' }}>
                                Registered Users Registry Matrix
                            </h3> 
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #1A1A1A', textAlign: 'left' }}>
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>Username</th>
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>Email Address</th>
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>Account Role</th>
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#707070' }}>Order History Log</th>
                                        <th style={{ padding: '12px 8px', textTransform: 'uppercase', fontSize: '0.68rem', color: '#1A1A1A', textAlign: 'right' }}>Administrative Control</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(userAccount => {
                                        const userOrders = orders.filter(o => o.user?._id === userAccount._id || o.user === userAccount._id);
                                        return (
                                            <tr key={userAccount._id} style={{ borderBottom: '1px solid #F0F0F0', backgroundColor: userAccount.isBanned ? '#FFF0F0' : 'transparent' }}>
                                                <td style={{ padding: '12px 8px', fontWeight: '500' }}>
                                                    {userAccount.username} {userAccount.isBanned && <span style={{ color: '#D9383A', fontSize: '0.65rem', border: '1px solid #D9383A', padding: '1px 4px', marginLeft: '5px', textTransform: 'uppercase' }}>Banned</span>}
                                                </td>
                                                <td style={{ padding: '12px 8px', color: '#555' }}>{userAccount.email}</td>
                                                <td style={{ padding: '12px 8px' }}>
                                                    <span style={{ fontSize: '0.75rem', padding: '3px 8px', backgroundColor: userAccount.isAdmin ? '#EAEAEA' : '#F5F5F5', borderRadius: '3px' }}>
                                                        {userAccount.isAdmin ? 'Admin' : 'Customer'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '12px 8px' }}>
                                                    <details style={{ cursor: 'pointer', color: '#444' }}>
                                                        <summary style={{ fontSize: '0.8rem', color: '#007BFF' }}>View Logs ({userOrders.length})</summary>
                                                        <div style={{ marginTop: '6px', padding: '8px', backgroundColor: '#F9F9F9', border: '1px solid #EEE', fontSize: '0.78rem' }}>
                                                            {userOrders.length === 0 ? "No previous transactions." : userOrders.map(uo => (
                                                                <div key={uo._id} style={{ marginBottom: '4px', borderBottom: '1px dashed #DDD', paddingBottom: '4px' }}>
                                                                    <strong>ID:</strong> {uo._id.slice(-6)} | <strong>Total:</strong> ₹{uo.totalPrice} | <strong>Status:</strong> {uo.status || 'Processing'}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </details>
                                                </td>
                                                <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                                                    {!userAccount.isAdmin ? (
                                                        <>
                                                            <button 
                                                                onClick={() => handleToggleBan(userAccount._id)} 
                                                                style={{ padding: '4px 10px', background: 'none', border: '1px solid #E5E5E5', color: userAccount.isBanned ? '#28A745' : '#E67E22', cursor: 'pointer', fontSize: '0.72rem', marginRight: '5px', textTransform: 'uppercase' }}
                                                            >
                                                                {userAccount.isBanned ? 'Unban Account' : 'Ban User'}
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDeleteUser(userAccount._id)} 
                                                                style={{ padding: '4px 10px', background: 'none', border: '1px solid #E5E5E5', color: '#D9383A', cursor: 'pointer', fontSize: '0.72rem', textTransform: 'uppercase' }}
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    ) : <span style={{ fontSize: '0.75rem', color: '#999', fontStyle: 'italic' }}>Protected Root</span>}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}

            {/* --- EDIT OVERLAY POPUP MODAL --- */}
            {editingProduct && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div style={{ backgroundColor: '#FFFFFF', padding: '30px', border: '1px solid #1A1A1A', width: '450px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h4 style={{ marginTop: 0, marginBottom: '20px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Modify Product Parameters</h4>
                        <form onSubmit={handleUpdateProduct}>
                            <div style={{ marginBottom: '12px' }}><label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Title</label><input type="text" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.title} onChange={(e) => setEditingProduct({...editingProduct, title: e.target.value})} required /></div>
                            <div style={{ marginBottom: '12px' }}><label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Price (₹)</label><input type="number" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.price} onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})} required /></div>
                            <div style={{ marginBottom: '12px' }}><label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Stock Quantity</label><input type="number" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.stock} onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})} required /></div>
                            <div style={{ marginBottom: '12px' }}><label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Image URL Location</label><input type="text" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.imageUrls} onChange={(e) => setEditingProduct({...editingProduct, imageUrls: e.target.value})} /></div>
                            <div style={{ marginBottom: '12px' }}><label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Description</label><textarea style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', height: '60px', resize: 'none', boxSizing: 'border-box' }} value={editingProduct.description} onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})} required /></div>
                            {['Men', 'Women'].includes(editingProduct.category) && (
                                <div style={{ marginBottom: '20px' }}><label style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', color: '#707070', marginBottom: '4px' }}>Sizes (Comma Separated)</label><input type="text" style={{ width: '100%', padding: '8px', border: '1px solid #E5E5E5', fontSize: '0.85rem', boxSizing: 'border-box' }} value={editingProduct.sizes} onChange={(e) => setEditingProduct({...editingProduct, sizes: e.target.value})} /></div>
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
    ); 
}; 

export default AdminDashboard;