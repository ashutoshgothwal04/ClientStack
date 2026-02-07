# PROPEASE - Quick Start (5 Minutes)

## TL;DR Setup

### 1. Backend Setup
\`\`\`bash
cd backend
npm install
npm run dev  # Starts on http://localhost:5000
\`\`\`

### 2. Frontend Setup (New Terminal)
\`\`\`bash
cd frontend
npm install
npm run dev  # Starts on http://localhost:5173
\`\`\`

### 3. Visit App
Open: **http://localhost:5173**

## Test Accounts

**Tenant:**
- Email: `user@propease.com`
- Password: `password123`

**Owner:**
- Email: `owner1@propease.com`
- Password: `password123`

## Key Features to Try

1. **Browse Properties**: Go to "Browse" → See properties across India
2. **Book Property**: Click property → Fill booking form → Confirm
3. **Message Owner**: Click "Contact Owner" → Real-time chat
4. **Owner Dashboard**: Switch to owner account → "My Properties" → Manage listings
5. **Track Bookings**: "My Bookings" → See all reservations

## Important Files to Know

- Backend API: `backend/routes/`
- Frontend Pages: `frontend/src/pages/`
- Database Models: `backend/models/`
- Styling: `frontend/src/globals.css`
- API Services: `frontend/src/services/api.js`

## Troubleshooting

**Backend won't start?**
\`\`\`bash
# Ensure MongoDB is running
mongod  # In another terminal
\`\`\`

**Port 5000 in use?**
\`\`\`bash
lsof -i :5000
kill -9 <PID>
\`\`\`

**Frontend won't load?**
\`\`\`bash
# Clear cache and restart
cd frontend
npm run dev
\`\`\`

## That's it! 🎉

Start building on PROPEASE. Happy coding!
