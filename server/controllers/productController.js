const Product = require('../models/Product');

// Get all products from database (sorted newest first)
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error.message);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

// Get a single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error('Error fetching product:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ message: 'Failed to fetch product' });
  }
};

// Create a new product
const createProduct = async (req, res) => {
  try {
    const {
      productName,
      brand,
      category,
      purchaseDate,
      warrantyExpiry,
      serialNumber,
      store,
      notes
    } = req.body;

    // Check required fields
    if (!productName || !brand || !category || !purchaseDate || !warrantyExpiry) {
      return res.status(400).json({
        message: 'Please fill in all required fields'
      });
    }

    // Check dates
    const parsedPurchaseDate = new Date(purchaseDate);
    const parsedExpiryDate = new Date(warrantyExpiry);

    if (isNaN(parsedPurchaseDate.getTime()) || isNaN(parsedExpiryDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date provided' });
    }

    if (parsedExpiryDate < parsedPurchaseDate) {
      return res.status(400).json({
        message: 'Warranty expiry date cannot be earlier than purchase date'
      });
    }

    const newProduct = new Product({
      productName: productName.trim(),
      brand: brand.trim(),
      category: category.trim(),
      purchaseDate: parsedPurchaseDate,
      warrantyExpiry: parsedExpiryDate,
      serialNumber: serialNumber ? serialNumber.trim() : '',
      store: store ? store.trim() : '',
      notes: notes ? notes.trim() : ''
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error('Error creating product:', error.message);
    res.status(500).json({ message: 'Failed to create product' });
  }
};

// Update an existing product by ID
const updateProduct = async (req, res) => {
  try {
    const {
      productName,
      brand,
      category,
      purchaseDate,
      warrantyExpiry,
      serialNumber,
      store,
      notes
    } = req.body;

    if (!productName || !brand || !category || !purchaseDate || !warrantyExpiry) {
      return res.status(400).json({
        message: 'Please fill in all required fields'
      });
    }

    const parsedPurchaseDate = new Date(purchaseDate);
    const parsedExpiryDate = new Date(warrantyExpiry);

    if (isNaN(parsedPurchaseDate.getTime()) || isNaN(parsedExpiryDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date provided' });
    }

    if (parsedExpiryDate < parsedPurchaseDate) {
      return res.status(400).json({
        message: 'Warranty expiry date cannot be earlier than purchase date'
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        productName: productName.trim(),
        brand: brand.trim(),
        category: category.trim(),
        purchaseDate: parsedPurchaseDate,
        warrantyExpiry: parsedExpiryDate,
        serialNumber: serialNumber ? serialNumber.trim() : '',
        store: store ? store.trim() : '',
        notes: notes ? notes.trim() : ''
      },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ message: 'Failed to update product' });
  }
};

// Delete a product by ID
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully', id: req.params.id });
  } catch (error) {
    console.error('Error deleting product:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ message: 'Failed to delete product' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
