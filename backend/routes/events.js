import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

// GET /events — list all events with optional search, category, month filters
router.get('/', async (req, res) => {
  try {
    const { search, category, month, year } = req.query;
    const filter = {};

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      filter.date = { $gte: start, $lte: end };
    }

    let query = Event.find(filter);

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
      query = Event.find(filter);
    }

    const events = await query.sort({ date: 1 });

    const eventsWithCount = events.map((e) => ({
      ...e.toObject(),
      registeredCount: e.registeredUsers.length,
      registeredUsers: undefined,
    }));

    res.json(eventsWithCount);
  } catch (error) {
    console.error('Error fetching events:', error.message);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// GET /events/:id — single event
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({
      ...event.toObject(),
      registeredCount: event.registeredUsers.length,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// POST /events/:id/register — register for event
router.post('/:id/register', async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    const alreadyRegistered = event.registeredUsers.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (alreadyRegistered) {
      return res.status(400).json({ error: 'Already registered for this event' });
    }

    if (event.registeredUsers.length >= event.capacity) {
      return res.status(400).json({ error: 'Event is full' });
    }

    event.registeredUsers.push({ name, email });
    await event.save();

    res.json({ message: 'Registration successful', registeredCount: event.registeredUsers.length });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// GET /events/user/:email — get events a user registered for
router.get('/user/:email', async (req, res) => {
  try {
    const email = req.params.email.toLowerCase();
    const events = await Event.find({ 'registeredUsers.email': { $regex: new RegExp(`^${email}$`, 'i') } })
      .sort({ date: 1 });

    const result = events.map((e) => ({
      _id: e._id,
      title: e.title,
      date: e.date,
      time: e.time,
      location: e.location,
      category: e.category,
      status: e.status,
      registeredCount: e.registeredUsers.length,
      capacity: e.capacity,
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user events' });
  }
});

export default router;
