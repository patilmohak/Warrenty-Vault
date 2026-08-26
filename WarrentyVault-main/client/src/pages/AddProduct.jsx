import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const AddProduct = () => {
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

  const handleChange = (event) => {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setFormData({
      ...formData,
      [fieldName]: fieldValue
    });

    // Clear error message once user types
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
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const newProduct = await response.json();

      if (!response.ok) {
        throw new Error(newProduct.message || 'Failed to save product');
      }

      // Navigate to the newly created product details page
      navigate(`/products/${newProduct._id}`);
    } catch (error) {
      console.error('Error adding product:', error);
      setServerError(error.message || 'Failed to save product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Product</h1>
          <p className="page-subtitle">
            Enter product purchase information and warranty dates to track.
          </p>
        </div>
        <Link to="/products" className="btn btn-outline">
          ← Back to Products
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
                placeholder="e.g. Logitech G102 Lightsync Mouse"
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
                placeholder="e.g. Logitech, Samsung, Apple"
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
                placeholder="Select or type category"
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
                placeholder="e.g. SN-99823-XYZ"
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
                placeholder="e.g. Amazon, Croma, BestBuy"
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
                placeholder="Add purchase invoice notes, claim instructions, extended warranty info, etc."
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to="/products" className="btn btn-secondary">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving Product...' : 'Save Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
