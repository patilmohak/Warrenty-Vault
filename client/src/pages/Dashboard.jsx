import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { calculateWarrantyStatus, formatDate } from '../utils/warrantyUtils';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');

      if (!response.ok) {
        throw new Error('Failed to load products from server');
      }

      const data = await response.json();
      setProducts(data);
      setError('');
    } catch (err) {
      console.error('Error fetching dashboard products:', err);
      setError('Unable to load products. Please make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Count warranties for dashboard statistics
  let activeCount = 0;
  let expiringCount = 0;
  let expiredCount = 0;

  products.forEach((product) => {
    const warranty = calculateWarrantyStatus(product.warrantyExpiry);

    if (warranty.status === 'active') {
      activeCount++;
    } else if (warranty.status === 'expiring') {
      expiringCount++;
    } else if (warranty.status === 'expired') {
      expiredCount++;
    }
  });

  // Products expiring within the next 30 days
  const expiringSoonProducts = products.filter((product) => {
    const warranty = calculateWarrantyStatus(product.warrantyExpiry);
    return warranty.status === 'expiring';
  });

  // Recent 5 products
  const recentProducts = products.slice(0, 5);

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <div className="alert alert-error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </div>
        <button onClick={fetchProducts} className="btn btn-secondary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Top Banner */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome to WarrantyVault</h1>
          <p className="page-subtitle">
            Keep track of your products and never lose track of a warranty again.
          </p>
        </div>
        <Link to="/products/new" className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Product
        </Link>
      </div>

      {/* 4 Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          label="Total Products"
          value={products.length}
          type="total"
          icon={(
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            </svg>
          )}
        />
        <StatCard
          label="Active Warranties"
          value={activeCount}
          type="active"
          icon={(
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          )}
        />
        <StatCard
          label="Expiring Soon"
          value={expiringCount}
          type="expiring"
          icon={(
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          )}
        />
        <StatCard
          label="Expired Warranties"
          value={expiredCount}
          type="expired"
          icon={(
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          )}
        />
      </div>

      {/* Expiring Soon Section */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Expiring Soon (Next 30 Days)
          </h2>
        </div>

        {expiringSoonProducts.length === 0 ? (
          <div className="empty-state" style={{ padding: '28px', maxWidth: '100%', margin: '0' }}>
            <p className="empty-title" style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
              You're all clear! No warranties are expiring soon.
            </p>
          </div>
        ) : (
          <div className="expiring-grid">
            {expiringSoonProducts.map((product) => {
              const warranty = calculateWarrantyStatus(product.warrantyExpiry);
              return (
                <div key={product._id} className="expiring-card">
                  <div className="expiring-card-top">
                    <div>
                      <h4 className="expiring-card-name">{product.productName}</h4>
                      <p className="expiring-card-brand">{product.brand}</p>
                    </div>
                    <StatusBadge expiryDate={product.warrantyExpiry} />
                  </div>

                  <div className="expiring-days-alert">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{warranty.detailText} (Expires on {formatDate(product.warrantyExpiry)})</span>
                  </div>

                  <Link to={`/products/${product._id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                    View Details
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recently Added Products Section */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">Recently Added Products</h2>
          <Link to="/products" className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
            View All Products →
          </Link>
        </div>

        {products.length === 0 ? (
          <EmptyState
            title="No Products Yet"
            description="Your warranty vault is empty. Add your first product to start tracking your warranties."
            actionText="Add Your First Product"
            actionLink="/products/new"
          />
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Brand</th>
                  <th>Category</th>
                  <th>Warranty Expiry</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((product) => (
                  <tr key={product._id}>
                    <td style={{ fontWeight: 600 }}>{product.productName}</td>
                    <td>{product.brand}</td>
                    <td>{product.category || 'General'}</td>
                    <td>{formatDate(product.warrantyExpiry)}</td>
                    <td>
                      <StatusBadge expiryDate={product.warrantyExpiry} />
                    </td>
                    <td>
                      <Link to={`/products/${product._id}`} className="btn btn-outline" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
