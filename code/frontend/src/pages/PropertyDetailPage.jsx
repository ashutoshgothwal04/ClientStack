import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyAPI, bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { MapPin, Bed, Bath, Maximize2, Star, User, MessageSquare, Calendar, AlertCircle } from 'lucide-react';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await propertyAPI.getById(id);
      setProperty(response.data.data);
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'user') {
      setBookingError('Only tenants can book properties');
      return;
    }

    setBookingLoading(true);
    setBookingError('');

    try {
      await bookingAPI.create({
        propertyId: id,
        ...bookingData,
      });
      alert('Booking created successfully!');
      setShowBookingForm(false);
      navigate('/bookings');
    } catch (error) {
      setBookingError(error.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>Property not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="mb-8">
            <img
              src={property.images[0]?.url || '/placeholder.svg?width=800&height=500'}
              alt={property.title}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>

          {/* Property Info */}
          <div className="mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{property.title}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5" style={{ color: 'hsl(var(--color-neutral-600))' }} />
                  <span className="text-lg" style={{ color: 'hsl(var(--color-neutral-600))' }}>
                    {property.location.address}, {property.location.city}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end gap-2 mb-2">
                  <Star className="w-5 h-5 fill-yellow-400" />
                  <span className="font-bold text-xl">{property.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-4 gap-4 mb-8 pb-8 border-b border-gray-300">
              <div className="card text-center">
                <Bed className="w-6 h-6 mx-auto mb-2" style={{ color: 'hsl(var(--color-primary))' }} />
                <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Bedrooms</p>
                <p className="text-2xl font-bold">{property.bedrooms}</p>
              </div>
              <div className="card text-center">
                <Bath className="w-6 h-6 mx-auto mb-2" style={{ color: 'hsl(var(--color-primary))' }} />
                <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Bathrooms</p>
                <p className="text-2xl font-bold">{property.bathrooms}</p>
              </div>
              <div className="card text-center">
                <Maximize2 className="w-6 h-6 mx-auto mb-2" style={{ color: 'hsl(var(--color-primary))' }} />
                <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Square Feet</p>
                <p className="text-2xl font-bold">{property.squareFeet}</p>
              </div>
              <div className="card text-center">
                <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Type</p>
                <p className="text-2xl font-bold capitalize">{property.propertyType}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">About</h2>
            <p style={{ color: 'hsl(var(--color-neutral-700))' }} className="leading-relaxed mb-6">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {property.amenities.map((amenity, index) => (
                <div key={index} className="card text-center py-3">
                  <p className="font-semibold">{amenity}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Owner Info */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-4">Property Owner</h2>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-lg">{property.owner.name}</p>
                <p style={{ color: 'hsl(var(--color-neutral-600))' }}>{property.owner.email}</p>
                {property.owner.phoneNumber && (
                  <p style={{ color: 'hsl(var(--color-neutral-600))' }}>{property.owner.phoneNumber}</p>
                )}
              </div>
              <button className="btn-primary flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Message
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar - Booking */}
        <div className="lg:col-span-1">
          <div className="card sticky top-20">
            <div className="mb-6">
              <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Price per month</p>
              <p className="text-4xl font-bold" style={{ color: 'hsl(var(--color-primary))' }}>
                ₹{property.price.toLocaleString()}
              </p>
            </div>

            {showBookingForm ? (
              <form onSubmit={handleBooking}>
                {bookingError && (
                  <div
                    className="mb-4 p-3 rounded flex items-center gap-2"
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.1)',
                      color: 'hsl(var(--color-error))',
                    }}
                  >
                    <AlertCircle className="w-4 h-4" />
                    {bookingError}
                  </div>
                )}

                <div className="mb-4">
                  <label className="block font-medium mb-2">Check-in Date</label>
                  <input
                    type="date"
                    required
                    value={bookingData.checkInDate}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, checkInDate: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>

                <div className="mb-4">
                  <label className="block font-medium mb-2">Check-out Date</label>
                  <input
                    type="date"
                    required
                    value={bookingData.checkOutDate}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, checkOutDate: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>

                <div className="mb-6">
                  <label className="block font-medium mb-2">Number of Guests</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={bookingData.numberOfGuests}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, numberOfGuests: parseInt(e.target.value) })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full btn-primary mb-2"
                  style={{ opacity: bookingLoading ? 0.6 : 1 }}
                >
                  {bookingLoading ? 'Creating Booking...' : 'Confirm Booking'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <button
                  onClick={() => {
                    if (!user || user.role !== 'user') {
                      navigate('/login');
                    } else {
                      setShowBookingForm(true);
                    }
                  }}
                  className="w-full btn-primary mb-3 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Book Now
                </button>
                <button className="w-full btn-secondary flex items-center justify-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Contact Owner
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
