import { Home, Server, Zap, Users, Shield, Code, Download, BookOpen, Terminal } from 'lucide-react';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">PROPEASE</span>
          </div>
          <p className="text-gray-600">MERN Stack Property Rental Platform</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            PROPEASE - Complete MERN Stack
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A professional property rental & booking platform for India with advanced search, real-time messaging, and separate dashboards for tenants and property owners.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold">
              ✓ Full Backend Implemented
            </div>
            <div className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold">
              ✓ React Frontend Ready
            </div>
            <div className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold">
              ✓ Real-time Chat
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-2 mb-4">
              <Server className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold">Backend Stack</h2>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Node.js + Express.js</li>
              <li>✓ MongoDB + Mongoose ODM</li>
              <li>✓ JWT Authentication (Role-based)</li>
              <li>✓ Socket.IO (Real-time Chat)</li>
              <li>✓ 40+ REST API Endpoints</li>
              <li>✓ Express Validator</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-bold">Frontend Stack</h2>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li>✓ React 18 + Vite</li>
              <li>✓ React Router v6</li>
              <li>✓ Tailwind CSS v4</li>
              <li>✓ Axios (HTTP Client)</li>
              <li>✓ Socket.IO Client</li>
              <li>✓ Lucide Icons</li>
            </ul>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Core Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border-l-4 border-blue-600">
              <Users className="w-8 h-8 text-blue-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">User Roles</h3>
              <p className="text-gray-600">Tenant, Property Owner, Admin - each with dedicated dashboards</p>
            </div>

            <div className="p-6 border-l-4 border-green-600">
              <Shield className="w-8 h-8 text-green-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">Secure Auth</h3>
              <p className="text-gray-600">JWT tokens, bcrypt password hashing, role-based access control</p>
            </div>

            <div className="p-6 border-l-4 border-purple-600">
              <Code className="w-8 h-8 text-purple-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">Real-time Chat</h3>
              <p className="text-gray-600">Socket.IO powered messaging between tenants and owners</p>
            </div>

            <div className="p-6 border-l-4 border-orange-600">
              <Home className="w-8 h-8 text-orange-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">Property Listings</h3>
              <p className="text-gray-600">Full CRUD operations with advanced search & filters</p>
            </div>

            <div className="p-6 border-l-4 border-red-600">
              <Zap className="w-8 h-8 text-red-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">Booking System</h3>
              <p className="text-gray-600">Complete booking workflow with status management</p>
            </div>

            <div className="p-6 border-l-4 border-pink-600">
              <Terminal className="w-8 h-8 text-pink-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">Indian Cities</h3>
              <p className="text-gray-600">50+ major Indian cities with real pricing & amenities</p>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
            <Terminal className="w-8 h-8" />
            Quick Setup (5 Minutes)
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Backend Setup</h3>
              <div className="bg-gray-900 rounded p-4 font-mono text-sm mb-4">
                <div className="text-green-400">$ cd backend</div>
                <div className="text-green-400">$ npm install</div>
                <div className="text-green-400">$ npm run dev</div>
                <div className="text-gray-500"># Runs on http://localhost:5000</div>
              </div>
              <p className="text-blue-100">MongoDB connection required. Update MONGODB_URI in .env file.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Frontend Setup (New Terminal)</h3>
              <div className="bg-gray-900 rounded p-4 font-mono text-sm mb-4">
                <div className="text-green-400">$ cd frontend</div>
                <div className="text-green-400">$ npm install</div>
                <div className="text-green-400">$ npm run dev</div>
                <div className="text-gray-500"># Runs on http://localhost:5173</div>
              </div>
              <p className="text-blue-100">Visit http://localhost:5173 in your browser</p>
            </div>
          </div>
        </div>

        {/* Test Accounts */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6">Test Accounts</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
              <h3 className="font-bold text-lg mb-3">Tenant User</h3>
              <div className="font-mono text-sm space-y-2">
                <div><span className="text-gray-600">Email:</span> <br/> user@propease.com</div>
                <div><span className="text-gray-600">Password:</span> <br/> password123</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
              <h3 className="font-bold text-lg mb-3">Property Owner</h3>
              <div className="font-mono text-sm space-y-2">
                <div><span className="text-gray-600">Email:</span> <br/> owner1@propease.com</div>
                <div><span className="text-gray-600">Password:</span> <br/> password123</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
              <h3 className="font-bold text-lg mb-3">Admin</h3>
              <div className="font-mono text-sm space-y-2">
                <div><span className="text-gray-600">Email:</span> <br/> admin@propease.com</div>
                <div><span className="text-gray-600">Password:</span> <br/> password123</div>
              </div>
            </div>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6">API Endpoints (Base: http://localhost:5000/api)</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-bold text-lg">Authentication</h3>
              <div className="text-gray-700 space-y-1 text-sm">
                <div>POST /auth/register - Register new user</div>
                <div>POST /auth/login - User login</div>
                <div>GET /auth/me - Get current user</div>
                <div>PUT /auth/update-profile - Update profile</div>
              </div>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-lg">Properties</h3>
              <div className="text-gray-700 space-y-1 text-sm">
                <div>GET /properties - Get all properties (with filters)</div>
                <div>GET /properties/:id - Get single property</div>
                <div>POST /properties - Create property (Owner)</div>
                <div>PUT /properties/:id - Update property</div>
                <div>DELETE /properties/:id - Delete property</div>
              </div>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-bold text-lg">Bookings</h3>
              <div className="text-gray-700 space-y-1 text-sm">
                <div>GET /bookings - Get user's bookings</div>
                <div>POST /bookings - Create booking</div>
                <div>PUT /bookings/:id/status - Update booking status</div>
                <div>DELETE /bookings/:id - Cancel booking</div>
              </div>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold text-lg">Messages</h3>
              <div className="text-gray-700 space-y-1 text-sm">
                <div>GET /messages/conversations - Get all conversations</div>
                <div>GET /messages/:id - Get conversation messages</div>
                <div>POST /messages - Send message</div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Structure */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6">Project Structure</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-blue-600">Backend</h3>
              <div className="font-mono text-sm text-gray-700 space-y-1 bg-gray-50 p-4 rounded">
                <div>backend/</div>
                <div className="ml-4">├── config/ (Database)</div>
                <div className="ml-4">├── models/ (Schemas)</div>
                <div className="ml-4">├── routes/ (API)</div>
                <div className="ml-4">├── middleware/ (Auth)</div>
                <div className="ml-4">├── socket/ (Chat)</div>
                <div className="ml-4">├── seeders/ (Data)</div>
                <div className="ml-4">└── server.js</div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4 text-orange-600">Frontend</h3>
              <div className="font-mono text-sm text-gray-700 space-y-1 bg-gray-50 p-4 rounded">
                <div>frontend/</div>
                <div className="ml-4">├── src/</div>
                <div className="ml-8">├── components/</div>
                <div className="ml-8">├── pages/</div>
                <div className="ml-8">├── context/</div>
                <div className="ml-8">├── services/</div>
                <div className="ml-8">└── App.jsx</div>
                <div className="ml-4">└── index.html</div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features to Try */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6">Features to Test</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
              <div>
                <h3 className="font-bold">Browse & Search Properties</h3>
                <p className="text-gray-600">Filter by city, price, bedrooms, amenities across all Indian cities</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
              <div>
                <h3 className="font-bold">Book Properties</h3>
                <p className="text-gray-600">Select dates, number of guests, and confirm booking instantly</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
              <div>
                <h3 className="font-bold">Real-time Messaging</h3>
                <p className="text-gray-600">Chat with property owners via Socket.IO powered messaging</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">4</div>
              <div>
                <h3 className="font-bold">Manage Bookings</h3>
                <p className="text-gray-600">View bookings, cancel reservations, track booking status</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">5</div>
              <div>
                <h3 className="font-bold">Owner Dashboard</h3>
                <p className="text-gray-600">Add properties, manage listings, approve bookings, view analytics</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">6</div>
              <div>
                <h3 className="font-bold">Save Bookmarks</h3>
                <p className="text-gray-600">Bookmark favorite properties and view them later</p>
              </div>
            </div>
          </div>
        </div>

        {/* Documentation Links */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200 p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            Documentation Files
          </h2>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold text-blue-600 mb-2">SETUP_GUIDE.md</h3>
              <p className="text-gray-700">Complete setup instructions, database schema, API documentation, and deployment guide</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold text-blue-600 mb-2">QUICK_START.md</h3>
              <p className="text-gray-700">5-minute quick start guide with terminal commands and test accounts</p>
            </div>
          </div>
        </div>

        {/* Getting Files */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Download className="w-8 h-8 text-green-600" />
            Get Started
          </h2>
          <p className="text-gray-700 mb-6">
            All files for the backend and frontend are ready to download. Use the "Download ZIP" or "Push to GitHub" button at the top right to get your copy.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">What You Get:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Complete backend with Express API & MongoDB models</li>
              <li>✓ React frontend with all pages and components</li>
              <li>✓ Real-time Socket.IO chat implementation</li>
              <li>✓ Database seeders with test data</li>
              <li>✓ Authentication & Authorization system</li>
              <li>✓ Responsive design with Tailwind CSS</li>
              <li>✓ Complete documentation & setup guides</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">PROPEASE - Professional MERN Stack Property Rental Platform</p>
          <p className="text-gray-400">Built with Node.js, Express, MongoDB, React & Socket.IO</p>
          <p className="text-gray-500 text-sm mt-4">© 2025 PROPEASE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
