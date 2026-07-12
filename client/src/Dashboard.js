import React, { useState } from 'react';

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dummy Enterprise Inventory Data matching backend layers
  const products = [
    { code: 'ASE-PRD-0001', name: 'Premium Leather Watch', category: 'Jewelry', price: 15000, stock: 4, minStock: 5 },
    { code: 'ASE-PRD-0002', name: 'Gold Diamond Ring', category: 'Jewelry', price: 85000, stock: 12, minStock: 3 },
    { code: 'ASE-PRD-0003', name: 'Silver Bracelet', category: 'Jewelry', price: 9500, stock: 0, minStock: 2 },
  ];

  return (
    <div style={{ display: 'flex', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
      {/* Sidebar Requirement */}
      <div style={{ width: '250px', backgroundColor: '#1e293b', color: '#fff', padding: '20px' }}>
        <h2>ASE Enterprise</h2>
        <hr style={{ borderColor: '#334155' }} />
        <p style={{ padding: '10px 0', cursor: 'pointer', fontWeight: 'bold', color: '#38bdf8' }}>📊 Dashboard</p>
        <p style={{ padding: '10px 0', cursor: 'pointer', opacity: 0.7 }}>📦 Products</p>
        <p style={{ padding: '10px 0', cursor: 'pointer', opacity: 0.7 }}>🛒 Orders</p>
        <p style={{ padding: '10px 0', cursor: 'pointer', opacity: 0.7 }}>⚙️ Settings</p>
      </div>

      {/* Main Content Pane */}
      <div style={{ flex: 1, padding: '30px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1>Inventory Dashboard</h1>
          <div>
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '8px 15px', borderRadius: '5px', border: '1px solid #cbd5e1', width: '250px' }}
            />
          </div>
        </header>

        {/* Dashboard Counter Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: '#64748b', margin: 0 }}>Total Products</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0 0 0' }}>3</p>
          </div>
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: '#eab308', margin: 0 }}>Low Stock Items</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#eab308', margin: '10px 0 0 0' }}>1</p>
          </div>
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: '#ef4444', margin: 0 }}>Out of Stock</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444', margin: '10px 0 0 0' }}>1</p>
          </div>
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: '#10b981', margin: 0 }}>Total Suppliers</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: '10px 0 0 0' }}>4</p>
          </div>
        </div>

        {/* Business Logic Critical Low Stock Alert View */}
        <div style={{ backgroundColor: '#fef2f2', borderLeft: '5px solid #ef4444', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
          <strong style={{ color: '#991b1b' }}>⚠️ Critical Warning:</strong> <span style={{ color: '#b91c1c' }}>Item "Premium Leather Watch" has dropped below safe operational threshold limits!</span>
        </div>

        {/* Product Grid Table */}
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b' }}>
                <th style={{ padding: '12px' }}>Product Code</th>
                <th style={{ padding: '12px' }}>Name</th>
                <th style={{ padding: '12px' }}>Category</th>
                <th style={{ padding: '12px' }}>Price (PKR)</th>
                <th style={{ padding: '12px' }}>Available Stock</th>
                <th style={{ padding: '12px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.code} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{p.code}</td>
                  <td style={{ padding: '12px' }}>{p.name}</td>
                  <td style={{ padding: '12px' }}>{p.category}</td>
                  <td style={{ padding: '12px' }}>{p.price.toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>{p.stock}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      backgroundColor: p.stock === 0 ? '#fef2f2' : p.stock <= p.minStock ? '#fef9c3' : '#f0fdf4',
                      color: p.stock === 0 ? '#ef4444' : p.stock <= p.minStock ? '#ca8a04' : '#16a34a'
                    }}>
                      {p.stock === 0 ? 'Out of Stock' : p.stock <= p.minStock ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Requirement UI */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', color: '#64748b', fontSize: '14px' }}>
            <span>Showing 1 to 3 of 3 entries</span>
            <div>
              <button disabled style={{ padding: '5px 10px', marginRight: '5px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#f1f5f9', cursor: 'not-allowed' }}>Previous</button>
              <button style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#1e293b', color: '#fff' }}>1</button>
              <button disabled style={{ padding: '5px 10px', marginLeft: '5px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#f1f5f9', cursor: 'not-allowed' }}>Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// Sidebar elements ko select karein
const navDashboard = document.getElementById('menu-dashboard');
const navProducts = document.getElementById('menu-products');
const navOrders = document.getElementById('menu-orders');
const navSettings = document.getElementById('menu-settings');

// Click events lagayein
navDashboard.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("Dashboard clicked");
    // Yahan dashboard ka content show karne ka function call karein
});

navProducts.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("Products clicked");
    // Yahan products table ya view load karne ka function call karein
});

navOrders.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("Orders clicked");
});

navSettings.addEventListener('click', (e) => {
    e.preventDefault();
    console.log("Settings clicked");
});