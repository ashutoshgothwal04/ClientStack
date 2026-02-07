import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import { Heart, Loader, MapPin } from 'lucide-react';

export default function BookmarksPage() {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setBookmarks(user.bookmarks || []);
      setLoading(false);
    }
  }, [user]);

  const handleRemoveBookmark = async (propertyId) => {
    try {
      await userAPI.removeBookmark(propertyId);
      setBookmarks(bookmarks.filter((id) => id !== propertyId));
      alert('Bookmark removed');
    } catch (error) {
      alert('Error removing bookmark');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Saved Properties</h1>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader className="w-8 h-8 animate-spin" style={{ color: 'hsl(var(--color-primary))' }} />
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="card text-center py-12">
          <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-xl" style={{ color: 'hsl(var(--color-neutral-600))' }}>
            No saved properties yet
          </p>
          <Link to="/properties" className="btn-primary mt-4 inline-block">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bookmarks.map((propertyId) => (
            <div key={propertyId} className="card hover:shadow-lg transition-shadow">
              <button
                onClick={() => handleRemoveBookmark(propertyId)}
                className="absolute top-3 right-3 p-2 bg-white rounded-full"
              >
                <Heart className="w-5 h-5 fill-red-500" style={{ color: 'hsl(var(--color-secondary))' }} />
              </button>
              <Link to={`/property/${propertyId}`}>
                <p className="font-semibold">Property {propertyId}</p>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
