import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaEdit, FaEye, FaTrash, FaUpload, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';
import { mockListings } from '../utils/mockData';

const VendorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'listings' | 'add' | 'profile'>('listings');
  const [showAddForm, setShowAddForm] = useState(false);

  const vendorListings = mockListings.filter(listing => listing.vendorId === 'v1');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <FaCheckCircle className="text-green-400" />;
      case 'pending':
        return <FaClock className="text-yellow-400" />;
      case 'rejected':
        return <FaTimesCircle className="text-red-400" />;
      default:
        return <FaClock className="text-gray-400" />;
    }
  };

  const AddListingForm = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-effect rounded-xl p-8"
    >
      <h3 className="font-orbitron text-2xl font-bold text-cyber-blue mb-6">
        Add New Listing
      </h3>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">Category</label>
            <select className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue">
              <option value="hostel">Hostel</option>
              <option value="mess">Mess/Hotel</option>
              <option value="laundry">Laundry</option>
              <option value="stationery">Stationery</option>
            </select>
          </div>
          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">Title</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
              placeholder="Enter listing title"
            />
          </div>
        </div>

        <div>
          <label className="block text-cyber-blue font-jetbrains mb-2">Description</label>
          <textarea
            rows={4}
            className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
            placeholder="Describe your service"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">Price (₹)</label>
            <input
              type="number"
              className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">Delivery Charges (₹)</label>
            <input
              type="number"
              className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
              placeholder="0"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span className="font-jetbrains text-white">Delivery Available</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-cyber-blue font-jetbrains mb-2">Upload Images</label>
          <div className="border-2 border-dashed border-cyber-blue rounded-lg p-8 text-center">
            <FaUpload className="text-4xl text-cyber-blue mx-auto mb-4" />
            <p className="font-jetbrains text-gray-400">
              Drag & drop images or click to browse
            </p>
          </div>
        </div>

        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-cyber-blue text-black px-8 py-3 rounded-lg font-jetbrains font-bold hover:bg-cyber-blue/80 transition-colors"
          >
            Submit for Review
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setShowAddForm(false)}
            className="cyber-button px-8 py-3 rounded-lg"
          >
            Cancel
          </motion.button>
        </div>
      </form>
    </motion.div>
  );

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
            Vendor Dashboard
          </h1>
          <p className="text-gray-400 font-jetbrains">
            Manage your business listings and profile
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex space-x-4 mb-8"
        >
          {[
            { id: 'listings', label: 'My Listings' },
            { id: 'add', label: 'Add Listing' },
            { id: 'profile', label: 'Profile' }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-lg font-jetbrains font-bold transition-colors ${
                activeTab === tab.id
                  ? 'bg-cyber-blue text-black'
                  : 'cyber-button'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        {activeTab === 'listings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-orbitron text-2xl font-bold text-white">
                Your Listings ({vendorListings.length})
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('add')}
                className="bg-cyber-blue text-black px-6 py-3 rounded-lg font-jetbrains font-bold hover:bg-cyber-blue/80 transition-colors flex items-center space-x-2"
              >
                <FaPlus />
                <span>Add New</span>
              </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {vendorListings.map((listing, index) => (
                <motion.div
                  key={listing.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-orbitron text-xl font-bold text-white mb-1">
                        {listing.title}
                      </h3>
                      <p className="text-gray-400 font-jetbrains text-sm">
                        {listing.category.charAt(0).toUpperCase() + listing.category.slice(1)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(listing.status)}
                      <span className={`font-jetbrains text-sm capitalize ${
                        listing.status === 'approved' ? 'text-green-400' :
                        listing.status === 'pending' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {listing.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 font-jetbrains text-sm mb-4">
                    {listing.description}
                  </p>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-cyber-blue font-jetbrains font-bold text-lg">
                      ₹{listing.price}
                    </span>
                    <span className="text-yellow-400 font-jetbrains text-sm">
                      ★ {listing.rating}/5
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="cyber-button px-4 py-2 rounded-lg flex items-center space-x-2"
                    >
                      <FaEye />
                      <span>View</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="cyber-button px-4 py-2 rounded-lg flex items-center space-x-2"
                    >
                      <FaEdit />
                      <span>Edit</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-red-700 transition-colors"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'add' && <AddListingForm />}

        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-effect rounded-xl p-8"
          >
            <h2 className="font-orbitron text-2xl font-bold text-cyber-blue mb-6">
              Business Profile
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-cyber-blue font-jetbrains mb-2">Business Name</label>
                <input
                  type="text"
                  defaultValue="CyberStay Hostel"
                  className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
                />
              </div>
              <div>
                <label className="block text-cyber-blue font-jetbrains mb-2">Contact Email</label>
                <input
                  type="email"
                  defaultValue="john@cyberstay.com"
                  className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
                />
              </div>
              <div>
                <label className="block text-cyber-blue font-jetbrains mb-2">Phone Number</label>
                <input
                  type="tel"
                  defaultValue="+1234567890"
                  className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
                />
              </div>
              <div>
                <label className="block text-cyber-blue font-jetbrains mb-2">Verification Status</label>
                <div className="flex items-center space-x-2 px-4 py-3 bg-green-900/20 border border-green-400 rounded-lg">
                  <FaCheckCircle className="text-green-400" />
                  <span className="text-green-400 font-jetbrains">Verified</span>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cyber-blue text-black px-8 py-3 rounded-lg font-jetbrains font-bold hover:bg-cyber-blue/80 transition-colors mt-6"
            >
              Update Profile
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default VendorDashboard;