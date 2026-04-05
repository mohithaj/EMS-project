const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

// GET /api/events - all events
router.get('/', authenticate, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, 
        COUNT(r.id) as registration_count,
        u.name as creator_name
      FROM events e
      LEFT JOIN registrations r ON e.id = r.event_id AND r.status = 'confirmed'
      LEFT JOIN users u ON e.created_by = u.id
      GROUP BY e.id, u.name
      ORDER BY e.date ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/events/upcoming
router.get('/upcoming', authenticate, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, COUNT(r.id) as registration_count
      FROM events e
      LEFT JOIN registrations r ON e.id = r.event_id AND r.status = 'confirmed'
      WHERE e.date >= NOW() AND e.status != 'cancelled'
      GROUP BY e.id
      ORDER BY e.date ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/events/:id
router.get('/:id', authenticate, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT e.*, COUNT(r.id) as registration_count, u.name as creator_name
      FROM events e
      LEFT JOIN registrations r ON e.id = r.event_id AND r.status = 'confirmed'
      LEFT JOIN users u ON e.created_by = u.id
      WHERE e.id = $1
      GROUP BY e.id, u.name
    `, [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Event not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/events - admin only
router.post('/', authenticate, requireAdmin, async (req, res) => {
  const { title, description, date, venue, category, capacity, organizer } = req.body;
  if (!title || !date || !venue) {
    return res.status(400).json({ error: 'Title, date, and venue are required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO events (title, description, date, venue, category, capacity, organizer, created_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
      [title, description, date, venue, category, capacity || 100, organizer, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/events/:id - admin only
router.put('/:id', authenticate, requireAdmin, async (req, res) => {
  const { title, description, date, venue, category, capacity, organizer, status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE events SET title=$1, description=$2, date=$3, venue=$4, category=$5, capacity=$6, organizer=$7, status=$8 WHERE id=$9 RETURNING *',
      [title, description, date, venue, category, capacity, organizer, status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Event not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/events/:id - admin only
router.delete('/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM events WHERE id = $1', [req.params.id]);
    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
