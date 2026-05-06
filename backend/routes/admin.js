import express from 'express';
import { body, validationResult } from 'express-validator';
import { protect, requireRole } from '../middleware/auth.js';
import Message from '../models/Message.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Content from '../models/Content.js';

const router = express.Router();

// All admin routes require authentication + admin role
router.use(protect);
router.use(requireRole('admin'));

// ─── ANALYTICS / STATS ──────────────────────────────────────────

// GET /admin/stats — dashboard analytics
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalEvents, totalMessages, totalContent] = await Promise.all([
      User.countDocuments(),
      Event.countDocuments(),
      Message.countDocuments(),
      Content.countDocuments(),
    ]);

    // Total registrations across all events
    const regAgg = await Event.aggregate([
      { $project: { count: { $size: '$registeredUsers' } } },
      { $group: { _id: null, total: { $sum: '$count' } } },
    ]);
    const totalRegistrations = regAgg[0]?.total || 0;

    // Registrations per event (for chart)
    const eventRegistrations = await Event.aggregate([
      {
        $project: {
          title: 1,
          category: 1,
          date: 1,
          count: { $size: '$registeredUsers' },
          capacity: 1,
        },
      },
      { $sort: { date: 1 } },
      { $limit: 10 },
    ]);

    // Users by role
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    // Recent registrations (last 10)
    const recentRegistrations = await Event.aggregate([
      { $unwind: '$registeredUsers' },
      { $sort: { 'registeredUsers.registeredAt': -1 } },
      { $limit: 10 },
      {
        $project: {
          eventTitle: '$title',
          eventId: '$_id',
          userName: '$registeredUsers.name',
          userEmail: '$registeredUsers.email',
          registeredAt: '$registeredUsers.registeredAt',
        },
      },
    ]);

    // Events by category
    const eventsByCategory = await Event.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Recent users (last 5)
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email role createdAt avatar');

    res.json({
      totalUsers,
      totalEvents,
      totalRegistrations,
      totalMessages,
      totalContent,
      eventRegistrations,
      usersByRole,
      recentRegistrations,
      eventsByCategory,
      recentUsers,
    });
  } catch (error) {
    console.error('Stats error:', error.message);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ─── USERS ───────────────────────────────────────────────────────

// GET /admin/users — list all users
router.get('/users', async (req, res) => {
  try {
    const { search, role, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (role && role !== 'all') filter.role = role;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('name email role provider isActive avatar createdAt');

    res.json({ users, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// PUT /admin/users/:id/role — change user role
router.put('/users/:id/role', async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select(
      'name email role isActive'
    );
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update role' });
  }
});

// PUT /admin/users/:id/status — toggle active/inactive
router.put('/users/:id/status', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Prevent admin from deactivating themselves
    if (user._id.toString() === req.user.id.toString()) {
      return res.status(400).json({ error: 'Cannot deactivate your own account' });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({ id: user._id, isActive: user.isActive });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user status' });
  }
});

// ─── EVENTS ──────────────────────────────────────────────────────

// POST /admin/events — create event
router.post(
  '/events',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('time').trim().notEmpty().withMessage('Time is required'),
    body('location').trim().notEmpty().withMessage('Location is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const eventData = {
        title: req.body.title,
        description: req.body.description,
        date: req.body.date,
        time: req.body.time,
        location: req.body.location,
        category: req.body.category,
        capacity: req.body.capacity || 100,
        tags: req.body.tags || [],
        status: req.body.status || 'upcoming',
        image: req.body.image || '',
        createdBy: req.user.id,
      };

      const event = await Event.create(eventData);
      res.status(201).json(event);
    } catch (error) {
      console.error('Create event error:', error.message);
      res.status(500).json({ error: 'Failed to create event' });
    }
  }
);

// PUT /admin/events/:id — update event
router.put('/events/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update event' });
  }
});

// DELETE /admin/events/:id — delete event
router.delete('/events/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Event deleted', id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

// GET /admin/events/:id/registrations — get registrations for an event
router.get('/events/:id/registrations', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).select('title registeredUsers capacity');
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({
      title: event.title,
      capacity: event.capacity,
      registrations: event.registeredUsers,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch registrations' });
  }
});

// ─── REGISTRATIONS (all events) ─────────────────────────────────

// GET /admin/registrations — all registrations across all events
router.get('/registrations', async (req, res) => {
  try {
    const registrations = await Event.aggregate([
      { $unwind: '$registeredUsers' },
      { $sort: { 'registeredUsers.registeredAt': -1 } },
      {
        $project: {
          eventTitle: '$title',
          eventId: '$_id',
          eventDate: '$date',
          category: '$category',
          userName: '$registeredUsers.name',
          userEmail: '$registeredUsers.email',
          registeredAt: '$registeredUsers.registeredAt',
        },
      },
    ]);
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch registrations' });
  }
});

// ─── CATEGORIES ──────────────────────────────────────────────────

// GET /admin/categories — list categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// POST /admin/categories — create category
router.post(
  '/categories',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('label').trim().notEmpty().withMessage('Label is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const existing = await Category.findOne({ name: req.body.name.toLowerCase() });
      if (existing) {
        return res.status(400).json({ error: 'Category already exists' });
      }

      const category = await Category.create({
        name: req.body.name.toLowerCase(),
        label: req.body.label,
        color: req.body.color || '#6366f1',
        icon: req.body.icon || '📌',
      });
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create category' });
    }
  }
);

// PUT /admin/categories/:id — update category
router.put('/categories/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// DELETE /admin/categories/:id — delete category
router.delete('/categories/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json({ message: 'Category deleted', id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

// ─── CONTENT ─────────────────────────────────────────────────────

// GET /admin/content — list all content
router.get('/content', async (req, res) => {
  try {
    const { type, status } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;

    const content = await Content.find(filter)
      .sort({ createdAt: -1 })
      .populate('author', 'name email');
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch content' });
  }
});

// POST /admin/content — create content
router.post(
  '/content',
  [
    body('type').isIn(['blog', 'announcement']).withMessage('Type must be blog or announcement'),
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('body').trim().notEmpty().withMessage('Body is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const contentData = {
        type: req.body.type,
        title: req.body.title,
        body: req.body.body,
        author: req.user.id,
        status: req.body.status || 'draft',
        tags: req.body.tags || [],
        coverImage: req.body.coverImage || '',
      };

      if (req.body.status === 'published') {
        contentData.publishedAt = new Date();
      }

      const content = await Content.create(contentData);
      const populated = await content.populate('author', 'name email');
      res.status(201).json(populated);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create content' });
    }
  }
);

// PUT /admin/content/:id — update content
router.put('/content/:id', async (req, res) => {
  try {
    if (req.body.status === 'published') {
      const existing = await Content.findById(req.params.id);
      if (existing && !existing.publishedAt) {
        req.body.publishedAt = new Date();
      }
    }

    const content = await Content.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate(
      'author',
      'name email'
    );
    if (!content) return res.status(404).json({ error: 'Content not found' });
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update content' });
  }
});

// DELETE /admin/content/:id — delete content
router.delete('/content/:id', async (req, res) => {
  try {
    const content = await Content.findByIdAndDelete(req.params.id);
    if (!content) return res.status(404).json({ error: 'Content not found' });
    res.json({ message: 'Content deleted', id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete content' });
  }
});

// ─── CONVERSATIONS / CHAT ────────────────────────────────────────

// GET /admin/conversations — get all unique users with their last message
router.get('/conversations', async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: '$userId',
          senderName: { $first: '$senderName' },
          lastMessage: { $first: '$message' },
          lastTimestamp: { $first: '$timestamp' },
          messageCount: { $sum: 1 },
          unreadCount: {
            $sum: {
              $cond: [{ $and: [{ $eq: ['$isRead', false] }, { $eq: ['$sender', 'user'] }] }, 1, 0],
            },
          },
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ]);
    res.json(conversations);
  } catch (error) {
    console.error('Error fetching conversations:', error.message);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// GET /admin/messages/:userId — get all messages for a specific user
router.get('/messages/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // Mark all user messages as read
    await Message.updateMany({ userId, sender: 'user', isRead: false }, { isRead: true });

    const messages = await Message.find({ userId }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error.message);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
