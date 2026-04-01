import db from '../config/db.js';

// @route   POST /api/items
// @desc    Create a new item
// @access  Private
export const createItem = async (req, res) => {
  try {
    const { title, description, category, type, location, date } = req.body;
    const userId = req.user.id;
    let imageUrl = null;

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    if (!title || !description || !category || !type) {
      return res.status(400).json({ message: 'Please provide required fields' });
    }

    const [result] = await db.query(
      'INSERT INTO items (title, description, category, type, image_url, location, date, user_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, category, type, imageUrl, location || null, date || null, userId, 'open']
    );

    res.status(201).json({
      id: result.insertId,
      title,
      description,
      category,
      type,
      image_url: imageUrl,
      location,
      date,
      user_id: userId,
      status: 'open',
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/items
// @desc    Get all items
// @access  Public
export const getItems = async (req, res) => {
  try {
    const { type, search } = req.query;
    let query = 'SELECT items.*, users.name as user_name, users.email as user_email FROM items JOIN users ON items.user_id = users.id';
    let queryParams = [];

    if (type) {
      query += ' WHERE items.type = ?';
      queryParams.push(type);
    }

    if (search) {
      query += type ? ' AND' : ' WHERE';
      query += ' (items.title LIKE ? OR items.description LIKE ?)';
      const searchParam = `%${search}%`;
      queryParams.push(searchParam, searchParam);
    }

    query += ' ORDER BY items.created_at DESC';

    const [items] = await db.query(query, queryParams);
    res.json(items);
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/items/:id
// @desc    Get single item
// @access  Public
export const getItemById = async (req, res) => {
  try {
    const [items] = await db.query(
      'SELECT items.*, users.name as user_name, users.email as user_email FROM items JOIN users ON items.user_id = users.id WHERE items.id = ?',
      [req.params.id]
    );

    if (items.length === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(items[0]);
  } catch (error) {
    console.error('Get item by ID error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   PUT /api/items/:id
// @desc    Update item status or details
// @access  Private
export const updateItem = async (req, res) => {
  try {
    const { status, title, description, category, location, date } = req.body;
    
    // Check if item exists and belongs to user
    const [items] = await db.query('SELECT * FROM items WHERE id = ?', [req.params.id]);
    
    if (items.length === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    // Ensure user owns item
    if (items[0].user_id !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    let imageUrl = items[0].image_url;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    await db.query(
      'UPDATE items SET title = ?, description = ?, category = ?, status = ?, image_url = ?, location = ?, date = ? WHERE id = ?',
      [
        title || items[0].title,
        description || items[0].description,
        category || items[0].category,
        status || items[0].status,
        imageUrl,
        location || items[0].location,
        date || items[0].date,
        req.params.id
      ]
    );

    const [updatedItem] = await db.query('SELECT * FROM items WHERE id = ?', [req.params.id]);
    res.json(updatedItem[0]);
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   DELETE /api/items/:id
// @desc    Delete item
// @access  Private
export const deleteItem = async (req, res) => {
  try {
    // Check if item exists
    const [items] = await db.query('SELECT * FROM items WHERE id = ?', [req.params.id]);
    
    if (items.length === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }
    
    // Ensure user owns item
    if (items[0].user_id !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await db.query('DELETE FROM items WHERE id = ?', [req.params.id]);
    res.json({ message: 'Item removed' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/items/user/me
// @desc    Get current user's items
// @access  Private
export const getUserItems = async (req, res) => {
  try {
    const [items] = await db.query('SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    res.json(items);
  } catch (error) {
    console.error('Get user items error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
