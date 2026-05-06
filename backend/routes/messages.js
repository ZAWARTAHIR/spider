import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

// GET /messages/:userId — return chat history for a user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const messages = await Message.find({ userId }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error.message);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
