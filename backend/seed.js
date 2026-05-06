import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Event from './models/Event.js';
import User from './models/User.js';
import Category from './models/Category.js';

await connectDB();

// ─── Seed Categories ─────────────────────────────────────────────
const categories = [
  { name: 'conference', label: 'Conference', color: '#6366f1', icon: '🎤' },
  { name: 'hackathon', label: 'Hackathon', color: '#ec4899', icon: '💻' },
  { name: 'workshop', label: 'Workshop', color: '#14b8a6', icon: '🔧' },
  { name: 'meetup', label: 'Meetup', color: '#f59e0b', icon: '🤝' },
  { name: 'seminar', label: 'Seminar', color: '#8b5cf6', icon: '📚' },
  { name: 'social', label: 'Social', color: '#ef4444', icon: '🎉' },
];

await Category.deleteMany({});
const insertedCategories = await Category.insertMany(categories);
console.log(`✅ Seeded ${insertedCategories.length} categories`);

// ─── Seed Admin User ─────────────────────────────────────────────
const existingAdmin = await User.findOne({ email: 'admin@nexussociety.com' });
if (!existingAdmin) {
  await User.create({
    name: 'Admin',
    email: 'admin@nexussociety.com',
    password: 'Admin@123',
    role: 'admin',
    provider: 'local',
  });
  console.log(`✅ Created admin user: admin@nexussociety.com / Admin@123`);
} else {
  console.log(`ℹ️  Admin user already exists`);
}

// ─── Seed Events ─────────────────────────────────────────────────
const events = [
  {
    title: 'Innovation Summit 2026',
    description: 'A full-day summit bringing together thought leaders, startups, and creators to discuss the future of technology and innovation. Keynotes, panels, and networking.',
    date: new Date('2026-06-15'),
    time: '9:00 AM - 6:00 PM',
    location: 'Grand Convention Center, Hall A',
    category: 'conference',
    capacity: 200,
    tags: ['innovation', 'technology', 'leadership', 'keynote'],
    status: 'upcoming',
  },
  {
    title: 'Hackathon: Build the Future',
    description: '48-hour hackathon where teams compete to build solutions for real-world problems. Prizes worth $10K. Open to all skill levels.',
    date: new Date('2026-07-08'),
    time: '10:00 AM (48 hours)',
    location: 'Tech Hub Campus',
    category: 'hackathon',
    capacity: 150,
    tags: ['coding', 'hackathon', 'prizes', 'teams'],
    status: 'upcoming',
  },
  {
    title: 'Design Thinking Workshop',
    description: 'An interactive workshop on applying design thinking principles to solve complex challenges. Hands-on exercises and group activities.',
    date: new Date('2026-08-20'),
    time: '2:00 PM - 5:00 PM',
    location: 'Creative Studio, Room 204',
    category: 'workshop',
    capacity: 40,
    tags: ['design', 'creativity', 'problem-solving'],
    status: 'upcoming',
  },
  {
    title: 'AI & Machine Learning Meetup',
    description: 'Monthly meetup for AI enthusiasts. This month: practical applications of LLMs in everyday development. Demos and Q&A.',
    date: new Date('2026-06-22'),
    time: '6:00 PM - 8:00 PM',
    location: 'NexusHub Coworking Space',
    category: 'meetup',
    capacity: 60,
    tags: ['AI', 'machine learning', 'LLM', 'demos'],
    status: 'upcoming',
  },
  {
    title: 'Startup Pitch Night',
    description: 'Watch 10 student startups pitch their ideas to a panel of investors and mentors. Network with founders and investors.',
    date: new Date('2026-07-15'),
    time: '7:00 PM - 9:30 PM',
    location: 'Innovation Auditorium',
    category: 'conference',
    capacity: 120,
    tags: ['startups', 'pitching', 'investors', 'networking'],
    status: 'upcoming',
  },
  {
    title: 'Web Development Bootcamp',
    description: '3-day intensive bootcamp covering React, Node.js, and modern web development. Build a complete project from scratch.',
    date: new Date('2026-08-05'),
    time: '9:00 AM - 4:00 PM',
    location: 'Digital Lab, Building C',
    category: 'workshop',
    capacity: 30,
    tags: ['react', 'nodejs', 'web development', 'bootcamp'],
    status: 'upcoming',
  },
  {
    title: 'Open Source Contribution Day',
    description: 'Spend a day contributing to popular open-source projects with guidance from experienced maintainers. Great for beginners.',
    date: new Date('2026-06-28'),
    time: '10:00 AM - 5:00 PM',
    location: 'Community Center, Lab 3',
    category: 'hackathon',
    capacity: 50,
    tags: ['open source', 'github', 'collaboration'],
    status: 'upcoming',
  },
  {
    title: 'Tech Networking Mixer',
    description: 'Casual evening of networking with industry professionals, alumni, and fellow members. Food, drinks, and great conversations.',
    date: new Date('2026-07-22'),
    time: '6:30 PM - 9:00 PM',
    location: 'Rooftop Lounge, Tower B',
    category: 'meetup',
    capacity: 80,
    tags: ['networking', 'social', 'community'],
    status: 'upcoming',
  },
  {
    title: 'Cybersecurity Workshop',
    description: 'Learn the fundamentals of cybersecurity, ethical hacking, and how to protect applications. Hands-on CTF challenges included.',
    date: new Date('2026-09-10'),
    time: '1:00 PM - 5:00 PM',
    location: 'Security Lab, Floor 2',
    category: 'workshop',
    capacity: 35,
    tags: ['cybersecurity', 'hacking', 'CTF', 'security'],
    status: 'upcoming',
  },
  {
    title: 'Annual General Meeting',
    description: 'NexusSociety annual meeting to review the year, elect new officers, and plan the upcoming semester. All members welcome.',
    date: new Date('2026-09-25'),
    time: '5:00 PM - 7:00 PM',
    location: 'Main Hall, University Center',
    category: 'conference',
    capacity: 300,
    tags: ['AGM', 'elections', 'planning'],
    status: 'upcoming',
  },
];

// Clear existing events and insert seed data
await Event.deleteMany({});
const inserted = await Event.insertMany(events);
console.log(`✅ Seeded ${inserted.length} events`);
process.exit(0);
