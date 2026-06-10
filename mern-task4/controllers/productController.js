const Product = require('../models/Product');

// 1. Pagination - Get All Products
exports.getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find().skip(skip).limit(limit),
      Product.countDocuments()
    ]);

    res.json({
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// 2. Image Upload - Create Product
exports.createProduct = async (req, res) => {
  try {
    const productData = { ...req.body };

    if (req.file) {
      productData.image = req.file.path; // Stores Cloudinary URL
    }

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 3. API Optimization - Selective Field Population
exports.getOptimizedProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .select('name price category') // Only return these fields
      .populate('category', 'name')  // Only populate category name
      .lean();                        // Returns plain JS objects

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// 4. Search Products
exports.searchProducts = async (req, res) => {
  try {
    const { query } = req.query;

    const results = await Product.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
