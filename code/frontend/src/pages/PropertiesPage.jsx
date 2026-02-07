import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { propertyAPI } from '../services/api';
import { MapPin, Bed, Bath, Maximize2, Star, Heart, Loader } from 'lucide-react';

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchProperties();
  }, [filters, page]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const response = await propertyAPI.getAll({
        ...filters,
        page,
        limit: 12,
      });
      setProperties(response.data.data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
    setPage(1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Browse Properties</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Filters */}
        <div className="md:col-span-1">
          <div className="card sticky top-20">
            <h3 className="font-bold text-lg mb-4">Filters</h3>

            <div className="mb-4">
              <label className="block font-medium mb-2">City</label>
              <input
                type="text"
                name="city"
                value={filters.city}
                onChange={handleFilterChange}
                placeholder="Enter city"
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div className="mb-4">
              <label className="block font-medium mb-2">Property Type</label>
              <select
                name="propertyType"
                value={filters.propertyType}
                onChange={handleFilterChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="room">Room</option>
                <option value="villa">Villa</option>
                <option value="studio">Studio</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block font-medium mb-2">Bedrooms</label>
              <select
                name="bedrooms"
                value={filters.bedrooms}
                onChange={handleFilterChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Any</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3+</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block font-medium mb-2">Price Range</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="Min"
                  className="flex-1 border border-gray-300 rounded px-3 py-2"
                />
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="Max"
                  className="flex-1 border border-gray-300 rounded px-3 py-2"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setFilters({
                  city: '',
                  propertyType: '',
                  minPrice: '',
                  maxPrice: '',
                  bedrooms: '',
                });
              }}
              className="w-full btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="md:col-span-3">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader className="w-8 h-8 animate-spin" style={{ color: 'hsl(var(--color-primary))' }} />
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl" style={{ color: 'hsl(var(--color-neutral-600))' }}>
                No properties found. Try adjusting your filters.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {properties.map((property) => (
                  <Link
                    key={property._id}
                    to={`/property/${property._id}`}
                    className="card overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="relative h-48 bg-gray-200 mb-4 rounded overflow-hidden">
                      <img
                        src={property.images[0]?.url || '/placeholder.svg?width=400&height=300'}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        className="absolute top-3 right-3 p-2 bg-white rounded-full"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        <Heart className="w-5 h-5" style={{ color: 'hsl(var(--color-secondary))' }} />
                      </button>
                    </div>

                    <div className="mb-2">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">{property.title}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400" />
                          <span className="font-semibold">{property.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mb-3" style={{ color: 'hsl(var(--color-neutral-600))' }}>
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{property.location.city}</span>
                      </div>
                    </div>

                    <div className="flex gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4" style={{ color: 'hsl(var(--color-neutral-500))' }} />
                        <span>{property.bedrooms}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-4 h-4" style={{ color: 'hsl(var(--color-neutral-500))' }} />
                        <span>{property.bathrooms}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Maximize2 className="w-4 h-4" style={{ color: 'hsl(var(--color-neutral-500))' }} />
                        <span>{property.squareFeet} sqft</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm" style={{ color: 'hsl(var(--color-neutral-600))' }}>Per Month</p>
                        <p className="text-2xl font-bold" style={{ color: 'hsl(var(--color-primary))' }}>
                          ₹{property.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-4 py-2">Page {page}</span>
                <button
                  onClick={() => setPage(page + 1)}
                  className="px-4 py-2 border border-gray-300 rounded btn-primary"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
