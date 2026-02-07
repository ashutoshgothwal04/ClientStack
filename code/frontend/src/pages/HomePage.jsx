import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, DollarSign, Users, MessageSquare, Shield, Zap } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';

export default function HomePage() {
  const features = [
    {
      icon: Search,
      title: 'Easy Search',
      description: 'Find properties across 50+ major Indian cities with advanced filters',
    },
    {
      icon: Shield,
      title: 'Verified Properties',
      description: 'All properties are verified and checked for authenticity',
    },
    {
      icon: MessageSquare,
      title: 'Direct Chat',
      description: 'Real-time messaging with property owners and tenants',
    },
    {
      icon: Zap,
      title: 'Instant Booking',
      description: 'Book properties instantly with confirmed dates',
    },
  ];

  const cities = [
    'Delhi NCR', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai',
    'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20" style={{ backgroundColor: 'hsl(var(--color-neutral-50))' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">
              Find Your Perfect <span style={{ color: 'hsl(var(--color-primary))' }}>Home</span>
            </h1>
            <p className="text-xl" style={{ color: 'hsl(var(--color-neutral-600))' }}>
              Browse thousands of verified properties across India. Easy search, instant booking, and direct communication with owners.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="card flex flex-col md:flex-row gap-3 p-4">
              <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded px-4">
                <MapPin className="w-5 h-5" style={{ color: 'hsl(var(--color-neutral-400))' }} />
                <input
                  type="text"
                  placeholder="Enter city..."
                  className="flex-1 bg-transparent border-0 py-2 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 border border-gray-300 rounded px-4">
                <Calendar className="w-5 h-5" style={{ color: 'hsl(var(--color-neutral-400))' }} />
                <input
                  type="date"
                  className="bg-transparent border-0 py-2 focus:outline-none"
                />
              </div>
              <Link
                to="/properties"
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search
              </Link>
            </div>
          </div>

          {/* Popular Cities */}
          <div className="max-w-3xl mx-auto">
            <p className="text-center mb-4 font-medium">Popular in:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {cities.slice(0, 5).map((city) => (
                <Link
                  key={city}
                  to={`/properties?city=${city}`}
                  className="px-4 py-2 rounded-full border border-gray-300 hover:border-blue-500"
                  style={{ borderColor: 'hsl(var(--color-primary))' }}
                >
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose <span style={{ color: 'hsl(var(--color-primary))' }}>PROPEASE</span>?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <feature.icon
                  className="w-12 h-12 mx-auto mb-4"
                  style={{ color: 'hsl(var(--color-primary))' }}
                />
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p style={{ color: 'hsl(var(--color-neutral-600))' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 text-white"
        style={{ backgroundColor: 'hsl(var(--color-primary))' }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Next Home?</h2>
          <p className="text-lg mb-8">Join thousands of users already using PROPEASE</p>
          <Link to="/properties" className="btn-secondary inline-block">
            Browse Properties Now
          </Link>
        </div>
      </section>
    </div>
  );
}
