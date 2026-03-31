const pool = require("./pool");


// Get all categories with item count
exports.getAllCategories = async () => {
  const { rows } = await pool.query(`
    SELECT 
      c.id,
      c.name,
      c.description,
      COUNT(i.id)::int AS item_count
    FROM categories c
    LEFT JOIN items i ON i.category_id = c.id
    GROUP BY c.id
    ORDER BY c.name
  `);
  return rows;
};

// Get category by ID
exports.getCategoryById = async (id) => {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );
  return rows[0];
};

// Get category by NAME (useful for your dataset)
exports.getCategoryByName = async (name) => {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE name = $1",
    [name]
  );
  return rows[0];
};

// Get all items in a category
exports.getItemsByCategory = async (categoryId) => {
  const { rows } = await pool.query(
    `SELECT * FROM items 
     WHERE category_id = $1 
     ORDER BY name`,
    [categoryId]
  );
  return rows;
};

// Insert category
exports.insertCategory = async (name, description) => {
  const { rows } = await pool.query(
    `INSERT INTO categories (name, description)
     VALUES ($1, $2)
     RETURNING *`,
    [name, description]
  );
  return rows[0];
};

// Update category
exports.updateCategory = async (id, name, description) => {
  const { rows } = await pool.query(
    `UPDATE categories
     SET name = $1, description = $2
     WHERE id = $3
     RETURNING *`,
    [name, description, id]
  );
  return rows[0];
};

// Delete category 
exports.deleteCategory = async (id) => {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
};


// Get all items with category name + created_at
exports.getAllItems = async () => {
  const { rows } = await pool.query(`
    SELECT 
      i.id,
      i.name,
      i.description,
      i.price,
      i.quantity,
      i.created_at,
      c.name AS category_name
    FROM items i
    JOIN categories c ON c.id = i.category_id
    ORDER BY i.name
  `);
  return rows;
};

// Get single item
exports.getItemById = async (id) => {
  const { rows } = await pool.query(
    `SELECT 
        i.*, 
        c.name AS category_name
     FROM items i
     JOIN categories c ON c.id = i.category_id
     WHERE i.id = $1`,
    [id]
  );
  return rows[0];
};

// Get items by category NAME (very useful for your dataset)
exports.getItemsByCategoryName = async (categoryName) => {
  const { rows } = await pool.query(
    `SELECT i.*
     FROM items i
     JOIN categories c ON c.id = i.category_id
     WHERE c.name = $1
     ORDER BY i.name`,
    [categoryName]
  );
  return rows;
};

// Insert item
exports.insertItem = async (name, description, price, quantity, categoryId) => {
  const { rows } = await pool.query(
    `INSERT INTO items (name, description, price, quantity, category_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, description, price, quantity, categoryId]
  );
  return rows[0];
};

// Update item
exports.updateItem = async (id, name, description, price, quantity, categoryId) => {
  const { rows } = await pool.query(
    `UPDATE items
     SET name = $1,
         description = $2,
         price = $3,
         quantity = $4,
         category_id = $5
     WHERE id = $6
     RETURNING *`,
    [name, description, price, quantity, categoryId, id]
  );
  return rows[0];
};

// Delete item
exports.deleteItem = async (id) => {
  await pool.query("DELETE FROM items WHERE id = $1", [id]);
};


