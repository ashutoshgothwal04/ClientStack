# PROPEASE - Complete Setup Guide

## Project Overview

PROPEASE is a full-featured MERN stack property rental and booking platform designed for the Indian real estate market. It features advanced search, real-time messaging, booking management, and separate dashboards for tenants and property owners.

## System Architecture

\`\`\`
PROPEASE
├── Backend (Node.js + Express + MongoDB)
│   ├── API Routes (REST endpoints)
│   ├── Models (User, Property, Booking, Message)
│   ├── Authentication (JWT + Role-based access)
│   ├── Socket.IO (Real-time messaging)
│   └── Database (MongoDB with Mongoose)
│
└── Frontend (React + Vite + Tailwind CSS)
    ├── Authentication Pages
    ├── Property Browsing & Search
    ├── Booking Management
    ├── Real-time Chat
    ├── User Dashboards
    └── Responsive UI
\`\`\`

## Prerequisites

- **Node.js**: v16 or higher
- **MongoDB**: Local or MongoDB Atlas (cloud)
- **npm**: Package manager
- **Git**: Version control

## Installation Steps

### Step 1: Clone and Navigate to Backend

\`\`\`bash
# Create project directory
mkdir propease-project
cd propease-project

# Create backend directory
mkdir backend
cd backend

# Initialize Node project
npm init -y

# Install all dependencies
npm install express mongoose dotenv bcryptjs jsonwebtoken cors socket.io multer express-validator
npm install --save-dev nodemon
\`\`\`

### Step 2: Setup Backend Environment

Create `.env` file in the backend directory:

\`\`\`bash
cat > .env << EOL
PORT=5000
MONGODB_URI=mongodb://localhost:27017/propease
JWT_SECRET=your_super_secret_jwt_key_2024_propease_india_change_this
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
EOL
\`\`\`

**For MongoDB Cloud (Atlas):**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Replace `MONGODB_URI` with your Atlas connection string

### Step 3: Setup Frontend

\`\`\`bash
# Navigate back to project root
cd ..

# Create React app with Vite
npm create vite@latest frontend -- --template react
cd frontend

# Install dependencies
npm install
npm install axios react-router-dom socket.io-client jwt-decode lucide-react
npm install -D tailwindcss@4 postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
\`\`\`

### Step 4: Create Frontend Environment File

\`\`\`bash
cat > .env << EOL
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
EOL
\`\`\`

### Step 5: Copy Configuration Files

The backend and frontend configuration files (package.json, .env, tailwind.config.js, etc.) are provided in the project structure. Ensure all files are in their correct locations.

### Step 6: Initialize Database with Seed Data

\`\`\`bash
# Navigate to backend
cd backend

# Run seed script to populate database
npm run seed
\`\`\`

You'll see output confirming seeded users:
\`\`\`
Admin Account: admin@propease.com / password123
Owner Account: owner1@propease.com / password123
User Account: user@propease.com / password123
\`\`\`

### Step 7: Start the Application

**Terminal 1 - Start Backend:**
\`\`\`bash
cd backend
npm run dev
\`\`\`

Backend will start on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
\`\`\`bash
cd frontend
npm run dev
\`\`\`

Frontend will start on `http://localhost:5173`

Visit: **http://localhost:5173**

## Quick Start Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Tenant User | user@propease.com | password123 |
| Property Owner | owner1@propease.com | password123 |
| Admin | admin@propease.com | password123 |

## Features Overview

### For Tenants (Users)
- Browse properties across 50+ Indian cities
- Advanced filtering (price, type, bedrooms, amenities)
- Book properties with date selection
- Save/bookmark favorite properties
- Real-time chat with property owners
- Track all bookings and history
- Dedicated user dashboard

### For Property Owners
- List new properties (apartments, houses, villas, rooms)
- Manage property listings (create, edit, delete)
- Upload multiple property images
- Manage booking requests (approve/reject)
- Real-time messaging with potential tenants
- Analytics dashboard with booking statistics
- Property performance tracking

### General Features
- JWT-based secure authentication
- Role-based access control
- Real-time messaging with Socket.IO
- Responsive design for all devices
- Modern UI with Tailwind CSS
- RESTful API architecture

## API Endpoints

### Authentication
\`\`\`
POST   /api/auth/register         - Register new user
POST   /api/auth/login            - User login
GET    /api/auth/me               - Get current user
PUT    /api/auth/update-profile   - Update user profile
\`\`\`

### Properties
\`\`\`
GET    /api/properties            - Get all properties (with filters)
GET    /api/properties/:id        - Get single property
POST   /api/properties            - Create property (Owner)
PUT    /api/properties/:id        - Update property (Owner)
DELETE /api/properties/:id        - Delete property (Owner)
GET    /api/properties/owner/:id  - Get owner's properties
\`\`\`

### Bookings
\`\`\`
GET    /api/bookings              - Get user's bookings
POST   /api/bookings              - Create booking
PUT    /api/bookings/:id/status   - Update booking status (Owner)
DELETE /api/bookings/:id          - Cancel booking
\`\`\`

### Messages
\`\`\`
GET    /api/messages/conversations - Get all conversations
GET    /api/messages/:id          - Get conversation messages
POST   /api/messages              - Send message
\`\`\`

### Users
\`\`\`
GET    /api/users/:id             - Get user profile
POST   /api/users/:id/bookmarks   - Add bookmark
DELETE /api/users/:id/bookmarks/:propertyId - Remove bookmark
\`\`\`

## Project Structure

\`\`\`
propease-project/
├── backend/
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Booking.js
│   │   ├── Message.js
│   │   └── Conversation.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── properties.js
│   │   ├── bookings.js
│   │   ├── messages.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js               # JWT verification
│   ├── socket/
│   │   └── socketHandlers.js     # Socket.IO logic
│   ├── seeders/
│   │   └── seed.js               # Database seeders
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Auth/
    │   │   │   ├── LoginForm.jsx
    │   │   │   └── RegisterForm.jsx
    │   │   └── Layout/
    │   │       ├── Navbar.jsx
    │   │       └── Footer.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── SocketContext.jsx
    │   ├── services/
    │   │   └── api.js            # Axios instance & API calls
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── PropertiesPage.jsx
    │   │   ├── PropertyDetailPage.jsx
    │   │   ├── BookingsPage.jsx
    │   │   ├── MessagesPage.jsx
    │   │   ├── OwnerDashboardPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── BookmarksPage.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── globals.css
    ├── index.html
    ├── .env
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
\`\`\`

## Database Schema

### User
\`\`\`javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phoneNumber: String,
  role: 'user' | 'owner' | 'admin',
  address: { city, state, country },
  bookmarks: [Property_IDs],
  ratingsGiven: [{ property, rating, review }]
}
\`\`\`

### Property
\`\`\`javascript
{
  title: String,
  description: String,
  owner: User_ID,
  propertyType: 'apartment' | 'house' | 'room' | 'villa',
  price: Number,
  location: { address, city, state, zipCode, coordinates },
  bedrooms: Number,
  bathrooms: Number,
  squareFeet: Number,
  amenities: [String],
  images: [{ url, uploadedAt }],
  availabilityStatus: 'available' | 'booked' | 'maintenance',
  rating: Number (0-5),
  reviews: [{ user, rating, comment, createdAt }]
}
\`\`\`

### Booking
\`\`\`javascript
{
  property: Property_ID,
  tenant: User_ID,
  owner: User_ID,
  checkInDate: Date,
  checkOutDate: Date,
  numberOfGuests: Number,
  totalPrice: Number,
  status: 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled'
}
\`\`\`

### Message
\`\`\`javascript
{
  sender: User_ID,
  recipient: User_ID,
  conversation: Conversation_ID,
  content: String,
  messageType: 'text' | 'image' | 'document',
  isRead: Boolean
}
\`\`\`

## Common Issues and Solutions

### MongoDB Connection Error
**Problem:** `Error: connect ECONNREFUSED`
**Solution:** 
- Ensure MongoDB is running locally: `mongod`
- Or use MongoDB Atlas cloud connection in .env

### Port Already in Use
**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`
**Solution:**
\`\`\`bash
# Kill process using port 5000
lsof -i :5000
kill -9 <PID>
\`\`\`

### CORS Errors
**Problem:** Cross-Origin errors in browser console
**Solution:** Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL

### Module Not Found
**Problem:** `Cannot find module 'express'`
**Solution:** Run `npm install` in the problematic directory (backend or frontend)

## Development Tips

### Enable Hot Reload
- Frontend: Vite automatically reloads on file changes
- Backend: nodemon watches for changes (configured in package.json)

### Testing the API
Use tools like **Postman** or **Insomnia** to test API endpoints before frontend integration.

### Debug Mode
Add console.log statements in server.js to track requests:
\`\`\`javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
\`\`\`

### Database Inspection
- **MongoDB Compass**: GUI tool for MongoDB inspection
- **MongoDB Atlas**: Built-in Data Explorer in cloud dashboard

## Deployment Guide

### Deploy Backend (Heroku/Railway)
1. Create account on Heroku or Railway
2. Connect GitHub repository
3. Set environment variables in dashboard
4. Deploy automatically on push

### Deploy Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Upload `dist` folder to Vercel/Netlify
3. Set `VITE_API_URL` to deployed backend URL

### Database (MongoDB Atlas)
1. Create free cluster on MongoDB Atlas
2. Update `MONGODB_URI` to your Atlas connection string
3. Ensure IP whitelist is configured

## Support & Troubleshooting

- Check console logs for detailed error messages
- Verify .env files have all required variables
- Ensure MongoDB is running
- Clear browser cache if UI doesn't update
- Restart both servers if experiencing issues

## Next Steps

1. Customize the design and branding
2. Add payment integration (Razorpay/Stripe)
3. Implement email notifications
4. Add property reviews and ratings
5. Integrate Google Maps
6. Deploy to production

## License

MIT License - Feel free to use for personal or commercial projects.

---

**Happy Building! 🚀**
