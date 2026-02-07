import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../services/api';
import { Calendar, User, Home, DollarSign, Clock, Loader } from 'lucide-react';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getAll({ role: 'tenant' });
      setBookings(response.data.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingAPI.cancel(bookingId);
      setBookings(bookings.filter((b) => b._id !== bookingId));
      alert('Booking cancelled successfully');
    } catch (error) {
      alert('Error cancelling booking');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      confirmed: '#10b981',
      completed: '#3b82f6',
      cancelled: '#ef4444',
      rejected: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  const filteredBookings = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Bookings</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto">
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className="px-4 py-2 rounded capitalize"
            style={{
              backgroundColor: filter === status ? 'hsl(var(--color-primary))' : 'hsl(var(--color-neutral-200))',
              color: filter === status ? 'white' : 'hsl(var(--color-neutral-700))',
            }}
          >
            {status}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader className="w-8 h-8 animate-spin" style={{ color: 'hsl(var(--color-primary))' }} />
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="text-center py-12 card">
          <p className="text-xl" style={{ color: 'hsl(var(--color-neutral-600))' }}>
            No bookings found
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="card">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Property</p>
                  <p className="font-semibold">{booking.property.title}</p>
                </div>
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Check-in</p>
                  <p className="font-semibold">{new Date(booking.checkInDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Check-out</p>
                  <p className="font-semibold">{new Date(booking.checkOutDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Total Price</p>
                  <p className="font-semibold text-lg" style={{ color: 'hsl(var(--color-primary))' }}>
                    ₹{booking.totalPrice.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-300">
                <div className="flex gap-2 items-center">
                  <span
                    className="px-3 py-1 rounded-full text-sm font-semibold capitalize text-white"
                    style={{ backgroundColor: getStatusColor(booking.status) }}
                  >
                    {booking.status}
                  </span>
                </div>
                {booking.status === 'pending' && (
                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    className="text-red-600 font-semibold hover:underline"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
