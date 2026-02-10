const productService = require("../services/product.service");

/**
 * GET /api/products
 */
exports.getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error("DATABASE ERROR:", error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

/**
 * GET /api/products/:id
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("DATABASE ERROR:", error);
    res.status(500).json({ message: "Failed to fetch product" });
  }
};

/**
 * POST /api/products
 */
exports.createProduct = async (req, res) => {
  try {
    const { name, price, stock, description, category_id } = req.body;
    const imageUrl = req.file
      ? `/uploads/products/${req.file.filename}` // FIXED template string
      : null;

    const product = await productService.createProduct({
      name,
      price,
      stock,
      description,
      category_id,
      imageUrl
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("DATABASE ERROR:", error);
    res.status(500).json({ message: "Failed to create product" });
  }
};

/**
 * PUT /api/products/:id
 */
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, stock, description, category_id } = req.body;

    const imageUrl = req.file
      ? `/uploads/products/${req.file.filename}`
      : null;

    const updatedProduct = await productService.updateProduct(
      req.params.id,
      { name, price, stock, description, category_id, imageUrl }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("DATABASE ERROR:", error);
    res.status(500).json({ message: "Failed to update product" });
  }
};

/**
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await productService.deleteProduct(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("DATABASE ERROR:", error);
    res.status(500).json({ message: "Failed to delete product" });
  }
};