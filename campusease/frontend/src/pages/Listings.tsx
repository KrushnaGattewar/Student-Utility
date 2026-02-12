import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useSearchParams } from 'react-router-dom';
import { FaFilter, FaMapMarkerAlt, FaStar, FaTruck, FaPhone } from 'react-icons/fa';
import { mockListings, mockColleges } from '../utils/mockData';
import { Listing } from '../types';

const Listings: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const collegeId = searchParams.get('college');
  
  const [listings, setListings] = useState<Listing[]>([]);
  const [filteredListings, setFilteredListings] = useState<Listing[]>([]);
  const [priceFilter, setPriceFilter] = useState<number>(10000);
  const [deliveryFilter, setDeliveryFilter] = useState<boolean>(false);
  const [showMap, setShowMap] = useState<boolean>(false);

  useEffect(() => {
    const filtered = mockListings.filter(
      listing => listing.category === category && listing.collegeId === collegeId
    );
    setListings(filtered);
    setFilteredListings(filtered);
  }, [category, collegeId]);

  useEffect(() => {
    let filtered = listings.filter(listing => listing.price <= priceFilter);
    if (deliveryFilter) {
      filtered = filtered.filter(listing => listing.deliveryAvailable);
    }
    setFilteredListings(filtered);
  }, [priceFilter, deliveryFilter, listings]);

  const college = mockColleges.find(c => c.id === collegeId);
  const categoryName = category?.charAt(0).toUpperCase() + category?.slice(1);

  return (
    <div className="min-h-screen p-8">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-orbitron text-4xl font-bold text-cyber-blue mb-2">
            {categoryName} near {college?.name}
          </h1>
          <p className="text-gray-400 font-jetbrains">
            {filteredListings.length} services available
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-xl p-6 mb-8"
        >
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-2">
              <FaFilter className="text-cyber-blue" />
              <span className="font-jetbrains text-cyber-blue">Filters:</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <label className="font-jetbrains text-white">Max Price:</label>
              <input
                type="range"
                min="0"
                max="2000"
                value={priceFilter}
                onChange={(e) => setPriceFilter(Number(e.target.value))}
                className="w-32"
              />
              <span className="font-jetbrains text-cyber-blue">₹{priceFilter}</span>
            </div>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={deliveryFilter}
                onChange={(e) => setDeliveryFilter(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="font-jetbrains text-white">Delivery Available</span>
            </label>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMap(!showMap)}
              className="cyber-button px-4 py-2 rounded-lg"
            >
              {showMap ? 'Hide Map' : 'Show Map'}
            </motion.button>
          </div>
        </motion.div>

        {/* Map View */}
        {showMap && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 300 }}
            className="glass-effect rounded-xl p-4 mb-8 overflow-hidden"
          >
            <div className="w-full h-full bg-cyber-gray rounded-lg flex items-center justify-center">
              <p className="text-cyber-blue font-jetbrains">
                Map View - {filteredListings.length} locations
              </p>
            </div>
          </motion.div>
        )}

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-effect rounded-xl overflow-hidden hover:border-cyber-blue transition-all duration-300"
            >
              {/* Image Carousel */}
              <div className="relative h-48 bg-cyber-gray">
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-cyber-blue text-black px-2 py-1 rounded font-jetbrains text-sm font-bold">
                  ₹{listing.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-orbitron text-xl font-bold text-white mb-2">
                  {listing.title}
                </h3>
                <p className="text-gray-400 font-jetbrains text-sm mb-4">
                  {listing.description}
                </p>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(listing.rating) ? 'text-yellow-400' : 'text-gray-600'} />
                    ))}
                  </div>
                  <span className="font-jetbrains text-sm text-gray-400">
                    {listing.rating}/5
                  </span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {listing.amenities.slice(0, 3).map((amenity, i) => (
                    <span
                      key={i}
                      className="bg-cyber-blue/20 text-cyber-blue px-2 py-1 rounded text-xs font-jetbrains"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Location & Delivery */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <FaMapMarkerAlt className="text-cyber-blue" />
                    <span className="font-jetbrains">{listing.location}</span>
                  </div>
                  {listing.deliveryAvailable && (
                    <div className="flex items-center space-x-2 text-sm text-green-400">
                      <FaTruck />
                      <span className="font-jetbrains">
                        Delivery: ₹{listing.deliveryCharges}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 cyber-button py-2 rounded-lg flex items-center justify-center space-x-2"
                  >
                    <FaPhone />
                    <span>Contact</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-cyber-blue text-black px-4 py-2 rounded-lg font-jetbrains font-bold hover:bg-cyber-blue/80 transition-colors"
                  >
                    View
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-400 font-jetbrains text-xl">
              No {categoryName?.toLowerCase()} found matching your criteria
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Listings;