import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { propertyAPI, bookingAPI } from '../services/api';
import { Plus, Edit2, Trash2, Eye, Loader } from 'lucide-react';

export default function OwnerDashboardPage() {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProperty, setNewProperty] = useState({
    title: '',
    description: '',
    propertyType: 'apartment',
    price: '',
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: '',
    location: {
      address: '',
      city: '',
      state: '',
    },
    amenities: [],
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const propsResponse = await propertyAPI.getByOwner(localStorage.getItem('userId'));
      const bookingsResponse = await bookingAPI.getAll({ role: 'owner' });
      setProperties(propsResponse.data.data);
      setBookings(bookingsResponse.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    
    try {
      await propertyAPI.create(newProperty);
      alert('Property added successfully!');
      setShowAddForm(false);
      fetchData();
      setNewProperty({
        title: '',
        description: '',
        propertyType: 'apartment',
        price: '',
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: '',
        location: {
          address: '',
          city: '',
          state: '',
        },
        amenities: [],
      });
    } catch (error) {
      alert('Error adding property');
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    if (!window.confirm('Are you sure you want to delete this property?')) {
      return;
    }

    try {
      await propertyAPI.delete(propertyId);
      setProperties(properties.filter((p) => p._id !== propertyId));
      alert('Property deleted successfully');
    } catch (error) {
      alert('Error deleting property');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Owner Dashboard</h1>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Property
        </button>
      </div>

      {showAddForm && (
        <div className="card mb-8 p-6">
          <h2 className="text-2xl font-bold mb-6">Add New Property</h2>
          <form onSubmit={handleAddProperty}>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Property Title"
                required
                value={newProperty.title}
                onChange={(e) => setNewProperty({ ...newProperty, title: e.target.value })}
                className="border border-gray-300 rounded px-4 py-2"
              />
              <select
                required
                value={newProperty.propertyType}
                onChange={(e) => setNewProperty({ ...newProperty, propertyType: e.target.value })}
                className="border border-gray-300 rounded px-4 py-2"
              >
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="room">Room</option>
                <option value="villa">Villa</option>
              </select>

              <input
                type="number"
                placeholder="Price (Monthly)"
                required
                value={newProperty.price}
                onChange={(e) => setNewProperty({ ...newProperty, price: e.target.value })}
                className="border border-gray-300 rounded px-4 py-2"
              />

              <input
                type="number"
                placeholder="Square Feet"
                required
                value={newProperty.squareFeet}
                onChange={(e) => setNewProperty({ ...newProperty, squareFeet: e.target.value })}
                className="border border-gray-300 rounded px-4 py-2"
              />

              <input
                type="number"
                placeholder="Bedrooms"
                min="1"
                value={newProperty.bedrooms}
                onChange={(e) => setNewProperty({ ...newProperty, bedrooms: parseInt(e.target.value) })}
                className="border border-gray-300 rounded px-4 py-2"
              />

              <input
                type="number"
                placeholder="Bathrooms"
                min="1"
                value={newProperty.bathrooms}
                onChange={(e) => setNewProperty({ ...newProperty, bathrooms: parseInt(e.target.value) })}
                className="border border-gray-300 rounded px-4 py-2"
              />

              <input
                type="text"
                placeholder="Address"
                required
                value={newProperty.location.address}
                onChange={(e) =>
                  setNewProperty({
                    ...newProperty,
                    location: { ...newProperty.location, address: e.target.value },
                  })
                }
                className="border border-gray-300 rounded px-4 py-2"
              />

              <input
                type="text"
                placeholder="City"
                required
                value={newProperty.location.city}
                onChange={(e) =>
                  setNewProperty({
                    ...newProperty,
                    location: { ...newProperty.location, city: e.target.value },
                  })
                }
                className="border border-gray-300 rounded px-4 py-2"
              />
            </div>

            <textarea
              placeholder="Description"
              required
              value={newProperty.description}
              onChange={(e) => setNewProperty({ ...newProperty, description: e.target.value })}
              className="w-full border border-gray-300 rounded px-4 py-2 mb-4"
              rows="4"
            />

            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                Add Property
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-gray-300 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card text-center">
          <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Total Properties</p>
          <p className="text-4xl font-bold" style={{ color: 'hsl(var(--color-primary))' }}>{properties.length}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Total Bookings</p>
          <p className="text-4xl font-bold" style={{ color: 'hsl(var(--color-primary))' }}>{bookings.length}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Pending Bookings</p>
          <p className="text-4xl font-bold" style={{ color: 'hsl(var(--color-primary))' }}>
            {bookings.filter((b) => b.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Properties List */}
      <div>
        <h2 className="text-2xl font-bold mb-6">My Properties</h2>
        {loading ? (
          <div className="flex items-center justify-center">
            <Loader className="w-8 h-8 animate-spin" style={{ color: 'hsl(var(--color-primary))' }} />
          </div>
        ) : properties.length === 0 ? (
          <div className="card text-center py-12">
            <p style={{ color: 'hsl(var(--color-neutral-600))' }}>No properties added yet</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {properties.map((property) => (
              <div key={property._id} className="card">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{property.title}</h3>
                    <p className="mb-2" style={{ color: 'hsl(var(--color-neutral-600))' }}>
                      {property.location.city} | {property.bedrooms} BHK | ₹{property.price}/month
                    </p>
                    <p style={{ color: 'hsl(var(--color-neutral-600))' }}>{property.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/property/${property._id}`}
                      className="btn-primary p-2"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => handleDeleteProperty(property._id)}
                      className="btn-secondary p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bookings */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>
        {bookings.length === 0 ? (
          <div className="card text-center py-12">
            <p style={{ color: 'hsl(var(--color-neutral-600))' }}>No bookings yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {bookings.slice(0, 10).map((booking) => (
              <div key={booking._id} className="card flex justify-between items-center">
                <div>
                  <p className="font-semibold">{booking.property.title}</p>
                  <p style={{ color: 'hsl(var(--color-neutral-600))' }}>
                    {booking.tenant.name} • {new Date(booking.checkInDate).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold text-white capitalize"
                  style={{
                    backgroundColor: booking.status === 'pending' ? '#f59e0b' : '#10b981',
                  }}
                >
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
