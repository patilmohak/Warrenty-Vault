const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    purchaseDate: {
      type: Date,
      required: [true, 'Purchase date is required']
    },
    warrantyExpiry: {
      type: Date,
      required: [true, 'Warranty expiry date is required']
    },
    serialNumber: {
      type: String,
      default: '',
      trim: true
    },
    store: {
      type: String,
      default: '',
      trim: true
    },
    notes: {
      type: String,
      default: '',
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
