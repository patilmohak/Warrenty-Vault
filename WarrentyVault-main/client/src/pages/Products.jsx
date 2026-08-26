import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import { calculateWarrantyStatus } from '../utils/warrantyUtils';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Delete modal state
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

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
      console.error('Error in Products page:', err);
      setError('Unable to load products. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Delete product by ID and update the list
  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;

    try {
      setDeleting(true);
      const response = await fetch(`/api/products/${productToDelete._id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      // Remove the deleted product from local state
      const updatedList = products.filter((product) => product._id !== productToDelete._id);
      setProducts(updatedList);
      setProductToDelete(null);
    } catch (err) {
      console.error('Delete error:', err);
      alert('Error deleting product. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  // Filter products by search text and warranty status
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();
    const matchesName = product.productName.toLowerCase().includes(search);
    const matchesBrand = product.brand.toLowerCase().includes(search);
    const matchesSearch = matchesName || matchesBrand;

    // If search term does not match, exclude product
    if (!matchesSearch) {
      return false;
    }

    // If 'all' is selected, include all matched products
    if (statusFilter === 'all') {
      return true;
    }

    // Otherwise check calculated warranty status
    const warranty = calculateWarrantyStatus(product.warrantyExpiry);
    return warranty.status === statusFilter;
  });

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading products from database...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">My Products</h1>
          <p className="page-subtitle">
            Manage your registered products, monitor warranty periods, and view details.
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

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button onClick={fetchProducts} className="btn btn-secondary" style={{ marginLeft: 'auto', padding: '4px 10px' }}>
            Retry
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="filter-bar">
        <div className="search-box">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search by product name or brand..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="filter-tabs">
          <button
            type="button"
            className={`filter-tab ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All ({products.length})
          </button>
          <button
            type="button"
            className={`filter-tab ${statusFilter === 'active' ? 'active' : ''}`}
            onClick={() => setStatusFilter('active')}
          >
            Active
          </button>
          <button
            type="button"
            className={`filter-tab ${statusFilter === 'expiring' ? 'active' : ''}`}
            onClick={() => setStatusFilter('expiring')}
          >
            Expiring Soon
          </button>
          <button
            type="button"
            className={`filter-tab ${statusFilter === 'expired' ? 'active' : ''}`}
            onClick={() => setStatusFilter('expired')}
          >
            Expired
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <EmptyState
          title="No Products in Vault"
          description="You haven't added any products yet. Keep your purchase details and warranties organized by adding your first product."
          actionText="Add Product"
          actionLink="/products/new"
        />
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          title="No Matching Products"
          description={`No products found matching "${searchTerm || statusFilter}". Try clearing your search or selecting a different status filter.`}
          actionText="Reset Filters"
          onActionClick={() => {
            setSearchTerm('');
            setStatusFilter('all');
          }}
        />
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onDelete={(selectedProduct) => setProductToDelete(selectedProduct)}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 className="modal-title">Delete Product</h3>
            <p className="modal-text">
              Are you sure you want to delete <strong>{productToDelete.productName}</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setProductToDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDeleteConfirm}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
