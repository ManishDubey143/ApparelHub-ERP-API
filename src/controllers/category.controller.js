const categoryService = require("../services/category.service");

/**
 * GET /api/categories
 */
exports.getCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAll();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/categories
 */
exports.createCategory = async (req, res) => {
  try {
    const { name, is_active } = req.body;
    const category = await categoryService.create(name, is_active);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * PUT /api/categories/:id
 */
exports.updateCategory = async (req, res) => {
  debugger
  try {
    const { id } = req.params;
    const { name, isActive } = req.body;
    console.log(isActive);
     console.log(req.body);
    const category = await categoryService.update(id, name, isActive);
    res.json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * DELETE /api/categories/:id
 */
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await categoryService.remove(id);
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * PATCH /api/categories/:id/status
 */
exports.updateCategoryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    const category = await categoryService.updateStatus(id, is_active);
    res.json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
