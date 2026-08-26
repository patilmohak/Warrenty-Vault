import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { calculateWarrantyStatus, formatDate } from '../utils/warrantyUtils';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Delete modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/products/${id}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Product not found.');
        }
        throw new Error('Failed to load product details.');
      }

      const productData = await response.json();
      setProduct(productData);
      setError('');
    } catch (err) {
      console.error('Error loading product details:', err);
      setError(err.message || 'Unable to load product.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete product from database');
      }

      navigate('/products');
    } catch (err) {
      console.error('Delete error:', err);
      alert('Error deleting product. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div>
        <div className="alert alert-error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error || 'Product not found.'}
        </div>
        <Link to="/products" className="btn btn-secondary">
          ← Back to All Products
        </Link>
      </div>
    );
  }

  const warranty = calculateWarrantyStatus(product.warrantyExpiry);

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <Link to="/products" className="btn btn-outline" style={{ marginBottom: '12px', fontSize: '0.85rem' }}>
            ← Back to Products
          </Link>
          <h1 className="page-title">{product.productName}</h1>
          <p className="page-subtitle">
            {product.brand} {product.category ? `· ${product.category}` : ''}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to={`/products/edit/${product._id}`} className="btn btn-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Edit Product
          </Link>
          <button onClick={() => setShowDeleteModal(true)} className="btn btn-danger">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            Delete
          </button>
        </div>
      </div>

      <div className="details-container">
        {/* Status Banner */}
        <div className={`details-status-banner ${warranty.status}`}>
          <div>
            <div className="banner-title">
              {warranty.status === 'active' && 'Warranty Active'}
              {warranty.status === 'expiring' && 'Warranty Expiring Soon'}
              {warranty.status === 'expired' && 'Warranty Expired'}
            </div>
            <div className="banner-subtitle">
              {warranty.detailText} (Valid until {formatDate(product.warrantyExpiry)})
            </div>
          </div>
          <div>
            <span className={`status-badge ${warranty.status}`} style={{ fontSize: '0.9rem', padding: '6px 14px' }}>
              {warranty.label}
            </span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="details-info-grid">
          <div className="info-box">
            <div className="info-box-label">Product Name</div>
            <div className="info-box-value">{product.productName}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Brand / Manufacturer</div>
            <div className="info-box-value">{product.brand}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Category</div>
            <div className="info-box-value">{product.category}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Purchase Date</div>
            <div className="info-box-value">{formatDate(product.purchaseDate)}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Warranty Expiration</div>
            <div className="info-box-value">{formatDate(product.warrantyExpiry)}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Serial Number</div>
            <div className="info-box-value">{product.serialNumber || 'Not specified'}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Store / Retailer</div>
            <div className="info-box-value">{product.store || 'Not specified'}</div>
          </div>

          <div className="info-box">
            <div className="info-box-label">Date Added</div>
            <div className="info-box-value">{formatDate(product.createdAt)}</div>
          </div>
        </div>

        {/* Notes */}
        <div className="notes-box">
          <div className="info-box-label" style={{ marginBottom: '8px' }}>
            Notes & Warranty Details
          </div>
          <div className="info-box-value" style={{ whiteSpace: 'pre-wrap', color: product.notes ? 'var(--text-primary)' : 'var(--text-muted)' }}>
            {product.notes || 'No notes added for this product.'}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="details-actions-bar">
          <Link to="/products" className="btn btn-secondary">
            Back to Products
          </Link>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to={`/products/edit/${product._id}`} className="btn btn-primary">
              Edit Product
            </Link>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 className="modal-title">Delete Product</h3>
            <p className="modal-text">
              Are you sure you want to delete <strong>{product.productName}</strong>? This will permanently delete the warranty record from MongoDB.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
