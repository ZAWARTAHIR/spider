# UCP CS Society — Official Website

A full-stack web application for the **Computer Science Society** of the **University of Central Punjab (UCP)**, Lahore. Built with React, Node.js, Express, MongoDB, and Socket.io.

![UCP CS Society](public/cslogo.png)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Running the Project](#-running-the-project)
- [Default Admin Credentials](#-default-admin-credentials)
- [Pages & Routes](#-pages--routes)
- [API Endpoints](#-api-endpoints)
- [Authentication System](#-authentication-system)
- [Admin Panel](#-admin-panel)
- [Google OAuth Setup](#-google-oauth-setup)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Public Website
- 🏠 **Homepage** — Hero section, about, events preview, blog, team, newsletter
- 📄 **About Page** — Mission, vision, values, stats, milestones timeline
- 📅 **Events Page** — Browse, filter, search, and register for events
- 📆 **Calendar Page** — Monthly calendar view of all events
- 📞 **Contact Page** — Contact form with address, email, phone, social links
- ❓ **FAQ Page** — Accordion-style frequently asked questions
- 💬 **Real-time Chat** — Socket.io powered live chat widget on every page
- 📱 **Fully Responsive** — Mobile-first design with hamburger menu

### Authentication
- 🔐 **JWT Authentication** — Secure token-based login/registration
- 🔑 **Google OAuth** — Sign in with Google (one-click)
- 🛡️ **RBAC** — Role-based access control (Admin/User roles)
- 🔒 **Secure Passwords** — bcrypt hashing with 12 salt rounds
- ✅ **Input Validation** — express-validator on all endpoints

### User Dashboard
- 📊 **Event Tracking** — View registered events (upcoming/completed)
- 💬 **Message History** — View chat conversations with admin
- 👤 **Profile Management** — View account info and role

### Admin Panel
- 📊 **Dashboard** — Analytics cards, charts, recent activity
- 📅 **Events CRUD** — Create, edit, delete events with modal forms
- 🏷️ **Categories** — Manage event categories with colors and icons
- 👥 **Registrations** — View all event registrations
- 📝 **Content** — Blog posts & announcements (draft/published)
- 💬 **Chat Management** — View all user conversations with unread badges
- 👤 **User Management** — List users, toggle roles, activate/deactivate

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 19 | UI framework |
| React Router v7 | Client-side routing |
| Vite | Build tool & dev server |
| Socket.io Client | Real-time chat |
| @react-oauth/google | Google Sign-In |
| Vanilla CSS | Styling (glassmorphism, animations) |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | ODM for MongoDB |
| Socket.io | Real-time WebSocket |
| JWT (jsonwebtoken) | Authentication tokens |
| bcryptjs | Password hashing |
| express-validator | Input validation |
| google-auth-library | Google token verification |
| dotenv | Environment variables |
| cors | Cross-origin requests |

---

## 📁 Project Structure

```
ucp-cs-society/
├── public/
│   ├── cslogo.png              # Society logo
│   └── favicon.svg             # Favicon
│
├── src/                        # Frontend source code
│   ├── assets/                 # Images (hero-bg, event-photo, blog-cover)
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminPanel.jsx  # Full admin panel (7 sections)
│   │   │   └── AdminPanel.css
│   │   ├── chat/
│   │   │   ├── ChatWidget.jsx  # Floating chat button
│   │   │   ├── ChatBox.jsx     # Chat interface
│   │   │   └── ChatBox.css
│   │   └── common/
│   │       ├── Navbar.jsx      # Navigation with hamburger menu
│   │       └── Navbar.css
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication state management
│   ├── pages/
│   │   ├── AboutPage.jsx       # About page
│   │   ├── AboutPage.css
│   │   ├── AuthPage.jsx        # Sign in / Sign up page
│   │   ├── AuthPage.css
│   │   ├── CalendarPage.jsx    # Monthly calendar view
│   │   ├── CalendarPage.css
│   │   ├── ContactPage.jsx     # Contact form page
│   │   ├── ContactPage.css
│   │   ├── DashboardPage.jsx   # User dashboard
│   │   ├── DashboardPage.css
│   │   ├── EventsPage.jsx      # Events browse & filter
│   │   ├── EventsPage.css
│   │   ├── FAQPage.jsx         # FAQ accordion page
│   │   └── FAQPage.css
│   ├── App.jsx                 # Homepage component
│   ├── App.css                 # Homepage styles
│   ├── index.css               # Global CSS variables & reset
│   └── main.jsx                # Entry point with routing
│
├── backend/                    # Backend source code
│   ├── models/
│   │   ├── User.js             # User model (auth, roles, Google OAuth)
│   │   ├── Event.js            # Events model
│   │   ├── Category.js         # Event categories
│   │   ├── Content.js          # Blog posts & announcements
│   │   ├── Message.js          # Chat messages
│   │   └── Registration.js     # Event registrations
│   ├── middleware/
│   │   └── auth.js             # JWT verify, RBAC middleware
│   ├── routes/
│   │   ├── auth.js             # Auth endpoints (register, login, Google)
│   │   └── admin.js            # Admin CRUD endpoints
│   ├── index.js                # Express server + Socket.io setup
│   ├── seed.js                 # Database seeder script
│   ├── package.json
│   └── .env                    # Backend environment variables
│
├── .env                        # Frontend environment variables
├── index.html                  # HTML entry point
├── package.json                # Frontend dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

---

## 📦 Prerequisites

Make sure you have the following installed on your machine:

| Software | Version | Download |
|----------|---------|----------|
| **Node.js** | v18 or higher | [nodejs.org](https://nodejs.org/) |
| **MongoDB** | v6 or higher | [mongodb.com](https://www.mongodb.com/try/download/community) |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |

> **Note:** MongoDB must be running locally on `mongodb://localhost:27017`. You can also use MongoDB Atlas (cloud) by updating the `MONGO_URI` in the `.env` file.

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ucp-cs-society.git
cd ucp-cs-society
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Set Up Environment Variables

Create the following `.env` files:

**Frontend `.env`** (in root directory):
```env
VITE_APP_NAME=UCP CS Society
VITE_APP_URL=http://localhost:5173
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

**Backend `backend/.env`**:
```env
MONGO_URI=mongodb://localhost:27017/spiderman_chat
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

> ⚠️ **Important:** Replace the placeholder values with your actual credentials. See [Google OAuth Setup](#-google-oauth-setup) for getting Google credentials.

### 5. Seed the Database

This creates the default admin user, event categories, and sample events:

```bash
cd backend
node seed.js
cd ..
```

You should see:
```
✅ MongoDB Connected: localhost
✅ Seeded 6 categories
✅ Created admin user: admin@nexussociety.com / Admin@123
✅ Seeded 10 events
```

---

## ▶️ Running the Project

You need to run **two terminals** — one for the backend and one for the frontend.

### Terminal 1: Start Backend Server

```bash
cd backend
node --watch index.js
```

Output:
```
✦  Nexus Server running on http://localhost:5000
📡 Socket.io ready for connections
✅ MongoDB Connected: localhost
```

### Terminal 2: Start Frontend Dev Server

```bash
npm run dev
```

Output:
```
VITE v8.0.10  ready in 260 ms
➜  Local:   http://localhost:5173/
```

### 3. Open in Browser

Visit: **http://localhost:5173/**

---

## 🔑 Default Admin Credentials

| Field | Value |
|-------|-------|
| Email | `admin@nexussociety.com` |
| Password | `Admin@123` |

Use these to log in at `/auth` and access the admin panel at `/admin`.

---

## 🗺️ Pages & Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Homepage | Public |
| `/about` | About Us | Public |
| `/events` | Events (browse & register) | Public |
| `/calendar` | Calendar View | Public |
| `/contact` | Contact Form | Public |
| `/faq` | FAQ | Public |
| `/auth` | Sign In / Sign Up | Public (redirects if logged in) |
| `/dashboard` | User Dashboard | 🔒 Authenticated users only |
| `/admin` | Admin Panel | 🔒 Admin role only |

---

## 🔌 API Endpoints

### Authentication (`/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Create new account |
| `POST` | `/auth/login` | Sign in with email/password |
| `POST` | `/auth/google` | Sign in with Google |
| `GET` | `/auth/me` | Get current user profile |
| `PUT` | `/auth/profile` | Update profile |

### Events (`/events`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/events` | Get all events |
| `GET` | `/events/:id` | Get single event |
| `POST` | `/events/:id/register` | Register for an event |
| `GET` | `/events/user/:email` | Get user's registered events |

### Admin (`/admin`) — 🔒 Admin only
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/admin/stats` | Dashboard analytics |
| `POST` | `/admin/events` | Create event |
| `PUT` | `/admin/events/:id` | Update event |
| `DELETE` | `/admin/events/:id` | Delete event |
| `GET` | `/admin/categories` | Get all categories |
| `POST` | `/admin/categories` | Create category |
| `PUT` | `/admin/categories/:id` | Update category |
| `DELETE` | `/admin/categories/:id` | Delete category |
| `GET` | `/admin/content` | Get all content |
| `POST` | `/admin/content` | Create content |
| `PUT` | `/admin/content/:id` | Update content |
| `DELETE` | `/admin/content/:id` | Delete content |
| `GET` | `/admin/users` | Get all users |
| `PUT` | `/admin/users/:id/role` | Toggle user role |
| `PUT` | `/admin/users/:id/status` | Toggle user status |
| `GET` | `/admin/registrations` | Get all registrations |
| `GET` | `/admin/conversations` | Get chat conversations |
| `GET` | `/admin/messages/:userId` | Get messages for a user |

### Messages (`/messages`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/messages/:chatId` | Get chat messages |

---

## 🔐 Authentication System

### How It Works

1. **Registration** — User submits name, email, password → password hashed with bcrypt → stored in MongoDB → JWT token returned
2. **Login** — User submits email, password → bcrypt compares → JWT token returned
3. **Google OAuth** — User clicks Google button → Google returns ID token → backend verifies with Google API → user created/found → JWT token returned
4. **Protected Routes** — Frontend checks JWT token → if valid, shows page; if not, redirects to `/auth`
5. **Admin Routes** — Same as above but also checks if `user.role === 'admin'`

### Security Features
- Passwords hashed with **bcrypt** (12 salt rounds)
- JWT tokens expire after **7 days**
- Password field is `select: false` (never leaked in API responses)
- Input validation on all endpoints
- RBAC middleware on admin routes

---

## 🛡️ Admin Panel

The admin panel at `/admin` has **7 sections**:

| Section | Features |
|---------|----------|
| 📊 Dashboard | Total users, events, registrations, messages, content stats. Bar chart for events by category. Recent registrations and users. |
| 📅 Events | Full CRUD. Create/edit/delete events with modal forms. See registered count per event. |
| 🏷️ Categories | Manage event categories. Each has a name, label, color, and icon. |
| 👥 Registrations | View all registrations across all events. Shows user, email, event, category, date. |
| 📝 Content | Manage blog posts and announcements. Support for draft/published status. |
| 💬 Chat | View all user conversations. See unread message count. Read message history. |
| 👤 Users | List all users. Toggle between admin/user roles. Activate/deactivate accounts. |

---

## 🔗 Google OAuth Setup

To enable "Sign in with Google":

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Go to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth client ID**
5. Configure **OAuth consent screen**:
   - User Type: External
   - App name: `UCP CS Society`
6. Create **OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins:
     ```
     http://localhost:5173
     http://localhost:5174
     https://your-production-domain.com  (add later)
     ```
   - Authorized redirect URIs:
     ```
     http://localhost:5173
     http://localhost:5174
     https://your-production-domain.com  (add later)
     ```
7. Copy **Client ID** and **Client Secret**
8. Paste them into both `.env` files

---

## 🌐 Deployment

### Frontend (Vercel / Netlify)

```bash
npm run build
```

This creates a `dist/` folder. Deploy it to:
- **Vercel**: `npx vercel`
- **Netlify**: Drag & drop `dist/` folder

> Set environment variables in the hosting platform's dashboard.

### Backend (Railway / Render / VPS)

1. Push `backend/` folder to a separate repo or use a monorepo
2. Set environment variables on the hosting platform
3. Start command: `node index.js`
4. Make sure MongoDB Atlas URI is set in `MONGO_URI`

### Important for Production
- Update `MONGO_URI` to use **MongoDB Atlas** (cloud database)
- Update `GOOGLE_CLIENT_ID` origins to include your production domain
- Set `JWT_SECRET` to a strong, random string
- Update CORS origin in `backend/index.js` to your production frontend URL

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is built for the **UCP Computer Science Society**. All rights reserved.

---

## 👥 Team

Built with ❤️ by the **UCP CS Society Tech Team**

- **University of Central Punjab**, Lahore, Pakistan
- 📧 cs.society@ucp.edu.pk
- 🌐 [ucp.edu.pk](https://ucp.edu.pk)
