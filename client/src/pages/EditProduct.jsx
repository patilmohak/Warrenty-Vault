import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toInputDateFormat } from '../utils/warrantyUtils';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: '',
    brand: '',
    category: '',
    purchaseDate: '',
    warrantyExpiry: '',
    serialNumber: '',
    store: '',
    notes: ''
  });

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const commonCategories = [
    'Smartphones & Tablets',
    'Computers & Laptops',
    'Electronics / Peripherals',
    'Audio & Headphones',
    'Home & Kitchen Appliances',
    'Gaming & Consoles',
    'Wearables & Smartwatches',
    'Cameras & Photography',
    'Other'
  ];

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/products/${id}`);

      if (!response.ok) {
        throw new Error('Failed to load product data for editing');
      }

      const productData = await response.json();
      setFormData({
        productName: productData.productName || '',
        brand: productData.brand || '',
        category: productData.category || '',
        purchaseDate: toInputDateFormat(productData.purchaseDate),
        warrantyExpiry: toInputDateFormat(productData.warrantyExpiry),
        serialNumber: productData.serialNumber || '',
        store: productData.store || '',
        notes: productData.notes || ''
      });
      setServerError('');
    } catch (error) {
      console.error('Error fetching product for edit:', error);
      setServerError('Unable to load product data. Please check connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setFormData({
      ...formData,
      [fieldName]: fieldValue
    });

    if (errors[fieldName]) {
      setErrors({
        ...errors,
        [fieldName]: ''
      });
    }
  };

  const validateForm = () => {
    const formErrors = {};

    if (!formData.productName.trim()) {
      formErrors.productName = 'Product name is required';
    }
    if (!formData.brand.trim()) {
      formErrors.brand = 'Brand is required';
    }
    if (!formData.category.trim()) {
      formErrors.category = 'Please choose or type a category';
    }
    if (!formData.purchaseDate) {
      formErrors.purchaseDate = 'Purchase date is required';
    }
    if (!formData.warrantyExpiry) {
      formErrors.warrantyExpiry = 'Warranty expiry date is required';
    }

    if (formData.purchaseDate && formData.warrantyExpiry) {
      const purchaseDate = new Date(formData.purchaseDate);
      const expiryDate = new Date(formData.warrantyExpiry);

      if (expiryDate < purchaseDate) {
        formErrors.warrantyExpiry = 'Warranty expiry date cannot be earlier than purchase date';
      }
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const updatedProduct = await response.json();

      if (!response.ok) {
        throw new Error(updatedProduct.message || 'Failed to update product');
      }

      // Navigate back to product details page
      navigate(`/products/${id}`);
    } catch (error) {
      console.error('Error updating product:', error);
      setServerError(error.message || 'Something went wrong while updating the product.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
        <p>Loading product details for editing...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Product</h1>
          <p className="page-subtitle">
            Update product specifications, purchase details, or warranty expiration.
          </p>
        </div>
        <Link to={`/products/${id}`} className="btn btn-outline">
          ← Cancel & Return
        </Link>
      </div>

      {serverError && (
        <div className="alert alert-error">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {serverError}
        </div>
      )}

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Product Name */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="productName">
                Product Name <span className="required">*</span>
              </label>
              <input
                id="productName"
                name="productName"
                type="text"
                className={`form-input ${errors.productName ? 'form-input-error' : ''}`}
                value={formData.productName}
                onChange={handleChange}
              />
              {errors.productName && <p className="error-message">{errors.productName}</p>}
            </div>

            {/* Brand */}
            <div className="form-group">
              <label className="form-label" htmlFor="brand">
                Brand / Manufacturer <span className="required">*</span>
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                className={`form-input ${errors.brand ? 'form-input-error' : ''}`}
                value={formData.brand}
                onChange={handleChange}
              />
              {errors.brand && <p className="error-message">{errors.brand}</p>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label className="form-label" htmlFor="category">
                Category <span className="required">*</span>
              </label>
              <input
                id="category"
                name="category"
                type="text"
                list="category-options"
                className={`form-input ${errors.category ? 'form-input-error' : ''}`}
                value={formData.category}
                onChange={handleChange}
              />
              <datalist id="category-options">
                {commonCategories.map((categoryName) => (
                  <option key={categoryName} value={categoryName} />
                ))}
              </datalist>
              {errors.category && <p className="error-message">{errors.category}</p>}
            </div>

            {/* Purchase Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="purchaseDate">
                Purchase Date <span className="required">*</span>
              </label>
              <input
                id="purchaseDate"
                name="purchaseDate"
                type="date"
                className={`form-input ${errors.purchaseDate ? 'form-input-error' : ''}`}
                value={formData.purchaseDate}
                onChange={handleChange}
              />
              {errors.purchaseDate && <p className="error-message">{errors.purchaseDate}</p>}
            </div>

            {/* Warranty Expiry Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="warrantyExpiry">
                Warranty Expiry Date <span className="required">*</span>
              </label>
              <input
                id="warrantyExpiry"
                name="warrantyExpiry"
                type="date"
                className={`form-input ${errors.warrantyExpiry ? 'form-input-error' : ''}`}
                value={formData.warrantyExpiry}
                onChange={handleChange}
              />
              {errors.warrantyExpiry && <p className="error-message">{errors.warrantyExpiry}</p>}
            </div>

            {/* Serial Number */}
            <div className="form-group">
              <label className="form-label" htmlFor="serialNumber">
                Serial Number (Optional)
              </label>
              <input
                id="serialNumber"
                name="serialNumber"
                type="text"
                className="form-input"
                value={formData.serialNumber}
                onChange={handleChange}
              />
            </div>

            {/* Store */}
            <div className="form-group">
              <label className="form-label" htmlFor="store">
                Store / Retailer (Optional)
              </label>
              <input
                id="store"
                name="store"
                type="text"
                className="form-input"
                value={formData.store}
                onChange={handleChange}
              />
            </div>

            {/* Notes */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="notes">
                Notes & Warranty Details (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                className="form-textarea"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to={`/products/${id}`} className="btn btn-secondary">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
