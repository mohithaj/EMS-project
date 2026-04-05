const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

// GET /api/registrations/my - current user's registrations
router.get('/my', authenticate, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT r.*, e.title, e.date, e.venue, e.category, e.description, e.organizer
      FROM registrations r
      JOIN events e ON r.event_id = e.id
      WHERE r.user_id = $1
      ORDER BY r.registered_at DESC
    `, [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/registrations - all (admin only)
router.get('/', authenticate, requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT r.*, u.name as student_name, u.email as student_email, u.department, u.student_id,
        e.title as event_title, e.date as event_date, e.venue as event_venue
      FROM registrations r
      JOIN users u ON r.user_id = u.id
      JOIN events e ON r.event_id = e.id
      ORDER BY r.registered_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/registrations - register for an event
router.post('/', authenticate, async (req, res) => {
  const { event_id } = req.body;
  if (!event_id) return res.status(400).json({ error: 'event_id is required' });
  try {
    // Check capacity
    const eventResult = await pool.query(
      'SELECT capacity, (SELECT COUNT(*) FROM registrations WHERE event_id = $1 AND status = \'confirmed\') as reg_count FROM events WHERE id = $1',
      [event_id]
    );
    if (eventResult.rows.length === 0) return res.status(404).json({ error: 'Event not found' });
    const { capacity, reg_count } = eventResult.rows[0];
    if (parseInt(reg_count) >= parseInt(capacity)) {
      return res.status(400).json({ error: 'Event is at full capacity' });
    }

    const result = await pool.query(
      'INSERT INTO registrations (user_id, event_id) VALUES ($1, $2) RETURNING *',
      [req.user.id, event_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Already registered for this event' });
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/registrations/:eventId - cancel registration
router.delete('/:eventId', authenticate, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM registrations WHERE user_id = $1 AND event_id = $2',
      [req.user.id, req.params.eventId]
    );
    res.json({ message: 'Registration cancelled' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/registrations/event/:eventId - all students for an event (admin)
router.get('/event/:eventId', authenticate, requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT r.*, u.name, u.email, u.department, u.student_id
      FROM registrations r
      JOIN users u ON r.user_id = u.id
      WHERE r.event_id = $1
      ORDER BY r.registered_at ASC
    `, [req.params.eventId]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
