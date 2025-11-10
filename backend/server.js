const express = require('express');
const app = express();
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

//  Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  CREATE – Register endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, branch, department, phone, event_name } = req.body;

    //  Required fields validation
    if (!name || !email || !event_name) {
      return res.status(400).json({ message: 'Name, email and event name are required' });
    }

    //  Insert into MySQL
    const sql = `
      INSERT INTO registrations (name, email, branch, department, phone, event_name)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(sql, [
      name, email, branch, department, phone, event_name
    ]);

    res.json({ message: 'Registered successfully', id: result.insertId });

  } catch (err) {
    console.error("Error in POST /api/register:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

//  READ – Get all registrations
app.get('/api/registrations', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM registrations ORDER BY registration_time DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error("Error in GET /api/registrations:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

//  DELETE – Remove specific registration
app.delete('/api/registrations/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const [result] = await pool.execute('DELETE FROM registrations WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Not found' });
    }

    res.json({ message: 'Deleted successfully' });

  } catch (err) {
    console.error("Error in DELETE /api/registrations/:id:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

//  UPDATE — Modify existing row
app.put('/api/registrations/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, branch, department, phone, event_name } = req.body;

    const sql = `
      UPDATE registrations
      SET name=?, email=?, branch=?, department=?, phone=?, event_name=?
      WHERE id=?
    `;

    const [result] = await pool.execute(sql, [
      name, email, branch, department, phone, event_name, id
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Not found' });
    }

    res.json({ message: 'Updated successfully' });

  } catch (err) {
    console.error("Error in PUT /api/registrations/:id:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

//  Start Server
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
