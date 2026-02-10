const pool = require('../config/db');

/**
 * Get all products
 */
exports.getAllProducts = async () => {
  const result = await pool.query(
    "SELECT * FROM products ORDER BY created_at DESC"
  );
  return result.rows;
};

/**
 * Get product by ID
 */
exports.getProductById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM products WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

/**
 * Create product
 */
exports.createProduct = async ({ name, price, stock, description, category_id, imageUrl }) => {
  const result = await pool.query(
    `INSERT INTO products (name, price, stock, description, category_id, image_url)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [name, price, stock, description, category_id, imageUrl]
  );

  return result.rows[0];
};

/**
 * Update product
 */
exports.updateProduct = async (id, { name, price, stock, description, category_id, imageUrl }) => {
  const result = await pool.query(
    `UPDATE products
     SET name = $1,
         price = $2,
         stock = $3,
         description = $4,
         category_id = $5,
         image_url = COALESCE($6, image_url)
     WHERE id = $7
     RETURNING *`,
    [name, price, stock, description, category_id, imageUrl, id]
  );

  return result.rows[0];
};

/**
 * Delete product
 */
exports.deleteProduct = async (id) => {
  const result = await pool.query(
    "DELETE FROM products WHERE id = $1 RETURNING id",
    [id]
  );

  return result.rowCount > 0;
};
