const db = require("../config/db");

/**
 * Get all categories
 */
exports.getAll = async () => {
  const result = await db.query(
    "SELECT * FROM categories ORDER BY id DESC"
  );
  return result.rows;
};

/**
 * Create category
 */
exports.create = async (name, is_active) => {
  const result = await db.query(
    "INSERT INTO categories (name,is_active) VALUES ($1,$2) RETURNING *",
    [name, is_active]
  );
  return result.rows[0];
};

/**
 * Update category
 */
exports.update = async (id, name, is_active) => {
  const result = await db.query(
    "UPDATE categories SET name=$1,is_active=$2 WHERE id=$3 RETURNING *",
    [name, is_active, id]
  );
  return result.rows[0];
};

/**
 * Delete category
 */
exports.remove = async (id) => {
  await db.query("DELETE FROM categories WHERE id=$1", [id]);
};

/**
 * Update category status
 */
exports.updateStatus = async (id, is_active) => {
  const result = await db.query(
    "UPDATE categories SET is_active=$1 WHERE id=$2 RETURNING *",
    [is_active, id]
  );
  return result.rows[0];
};
