import 'dotenv/config';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import connectDB from './config/db.js';
import authRouter from './routes/auth.js';
import messagesRouter from './routes/messages.js';
import adminRouter from './routes/admin.js';
import eventsRouter from './routes/events.js';
import Message from './models/Message.js';

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.io setup with CORS
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/auth', authRouter);
app.use('/messages', messagesRouter);
app.use('/admin', adminRouter);
app.use('/events', eventsRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'Nexus Chat server is running ✦' });
});

// Socket.io Events
io.on('connection', (socket) => {
  console.log(`🔌 User connected: ${socket.id}`);

  // User joins their personal room
  socket.on('join', ({ userId, userName }) => {
    socket.join(userId);
    socket.userId = userId;
    socket.userName = userName;
    console.log(`🕸️ ${userName} (${userId}) joined their room`);
  });

  // Admin joins the admin room
  socket.on('admin_join', () => {
    socket.join('admin');
    console.log(`🛡️ Admin joined`);
  });

  // Send message — save to DB and broadcast
  socket.on('send_message', async (data) => {
    try {
      const { userId, sender, senderName, message } = data;

      // Save to database
      const newMessage = await Message.create({
        userId,
        sender,
        senderName,
        message,
        isRead: sender === 'admin', // Admin messages are auto-read
      });

      const messageData = {
        _id: newMessage._id,
        userId: newMessage.userId,
        sender: newMessage.sender,
        senderName: newMessage.senderName,
        message: newMessage.message,
        isRead: newMessage.isRead,
        timestamp: newMessage.timestamp,
      };

      // Emit to the user's room
      io.to(userId).emit('receive_message', messageData);

      // Also emit to admin room
      io.to('admin').emit('receive_message', messageData);

      console.log(`💬 ${senderName}: ${message}`);
    } catch (error) {
      console.error('Error saving message:', error.message);
      socket.emit('error_message', { error: 'Failed to send message' });
    }
  });

  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n✦  Nexus Server running on http://localhost:${PORT}`);
  console.log(`📡 Socket.io ready for connections\n`);
});
