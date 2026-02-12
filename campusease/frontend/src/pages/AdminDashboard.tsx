import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaBuilding, FaCheckCircle, FaTimesCircle, FaEye, FaTrash, FaChartBar } from 'react-icons/fa';
import { mockListings, mockVendors, mockUsers } from '../utils/mockData';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'listings' | 'vendors' | 'users'>('overview');

  const pendingListings = mockListings.filter(l => l.status === 'pending');
  const pendingVendors = mockVendors.filter(v => v.status === 'pending');

  const stats = [
    { label: 'Total Users', value: mockUsers.length, icon: FaUsers, color: 'cyber-blue' },
    { label: 'Active Listings', value: mockListings.filter(l => l.status === 'approved').length, icon: FaBuilding, color: 'cyber-green' },
    { label: 'Pending Reviews', value: pendingListings.length + pendingVendors.length, icon: FaCheckCircle, color: 'yellow-400' },
    { label: 'Total Revenue', value: '₹1,25,000', icon: FaChartBar, color: 'cyber-purple' }
  ];

  const handleApprove = (type: 'listing' | 'vendor', id: string) => {
    console.log(`Approving ${type}:`, id);
    // Implementation would update the status
  };

  const handleReject = (type: 'listing' | 'vendor', id: string) => {
    console.log(`Rejecting ${type}:`, id);
    // Implementation would update the status
  };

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
            Admin Control Center
          </h1>
          <p className="text-gray-400 font-jetbrains">
            Manage users, listings, and system operations
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex space-x-4 mb-8 overflow-x-auto"
        >
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'listings', label: 'Listings' },
            { id: 'vendors', label: 'Vendors' },
            { id: 'users', label: 'Users' }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-lg font-jetbrains font-bold transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-cyber-blue text-black'
                  : 'cyber-button'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6 hover:border-cyber-blue transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className={`text-3xl text-${stat.color}`} />
                    <span className={`text-2xl font-orbitron font-bold text-${stat.color}`}>
                      {stat.value}
                    </span>
                  </div>
                  <h3 className="font-jetbrains text-gray-300">{stat.label}</h3>
                </motion.div>
              ))}
            </div>

            {/* Pending Approvals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pending Listings */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-effect rounded-xl p-6"
              >
                <h3 className="font-orbitron text-xl font-bold text-cyber-blue mb-4">
                  Pending Listings ({pendingListings.length})
                </h3>
                <div className="space-y-4">
                  {pendingListings.slice(0, 3).map((listing) => (
                    <div key={listing.id} className="bg-cyber-gray rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-jetbrains font-bold text-white">{listing.title}</h4>
                        <span className="text-cyber-blue font-jetbrains text-sm">₹{listing.price}</span>
                      </div>
                      <p className="text-gray-400 font-jetbrains text-sm mb-3">
                        {listing.description.substring(0, 80)}...
                      </p>
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleApprove('listing', listing.id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Approve
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleReject('listing', listing.id)}
                          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                        >
                          Reject
                        </motion.button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Pending Vendors */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-effect rounded-xl p-6"
              >
                <h3 className="font-orbitron text-xl font-bold text-cyber-blue mb-4">
                  Pending Vendors ({pendingVendors.length})
                </h3>
                <div className="space-y-4">
                  {pendingVendors.slice(0, 3).map((vendor) => (
                    <div key={vendor.id} className="bg-cyber-gray rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-jetbrains font-bold text-white">{vendor.businessName}</h4>
                        <span className="text-cyber-blue font-jetbrains text-sm">{vendor.email}</span>
                      </div>
                      <p className="text-gray-400 font-jetbrains text-sm mb-3">
                        Contact: {vendor.phone}
                      </p>
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleApprove('vendor', vendor.id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Approve
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleReject('vendor', vendor.id)}
                          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                        >
                          Reject
                        </motion.button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Listings Tab */}
        {activeTab === 'listings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="font-orbitron text-2xl font-bold text-white">
              All Listings ({mockListings.length})
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {mockListings.map((listing, index) => (
                <motion.div
                  key={listing.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-orbitron text-lg font-bold text-white mb-1">
                        {listing.title}
                      </h3>
                      <p className="text-gray-400 font-jetbrains text-sm">
                        {listing.category.charAt(0).toUpperCase() + listing.category.slice(1)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded text-xs font-jetbrains ${
                        listing.status === 'approved' ? 'bg-green-900/50 text-green-400' :
                        listing.status === 'pending' ? 'bg-yellow-900/50 text-yellow-400' :
                        'bg-red-900/50 text-red-400'
                      }`}>
                        {listing.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 font-jetbrains text-sm mb-4">
                    {listing.description.substring(0, 100)}...
                  </p>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-cyber-blue font-jetbrains font-bold">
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
                      className="cyber-button px-3 py-2 rounded-lg flex items-center space-x-1"
                    >
                      <FaEye />
                      <span>View</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-red-600 text-white px-3 py-2 rounded-lg flex items-center space-x-1 hover:bg-red-700 transition-colors"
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

        {/* Vendors Tab */}
        {activeTab === 'vendors' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="font-orbitron text-2xl font-bold text-white">
              All Vendors ({mockVendors.length})
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockVendors.map((vendor, index) => (
                <motion.div
                  key={vendor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-xl p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-orbitron text-lg font-bold text-white mb-1">
                        {vendor.businessName}
                      </h3>
                      <p className="text-gray-400 font-jetbrains text-sm">
                        {vendor.name} • {vendor.email}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-jetbrains ${
                      vendor.status === 'approved' ? 'bg-green-900/50 text-green-400' :
                      vendor.status === 'pending' ? 'bg-yellow-900/50 text-yellow-400' :
                      'bg-red-900/50 text-red-400'
                    }`}>
                      {vendor.status}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-gray-300 font-jetbrains text-sm">
                      Phone: {vendor.phone}
                    </p>
                    <p className="text-gray-300 font-jetbrains text-sm">
                      Listings: {vendor.listings.length}
                    </p>
                    <p className="text-gray-300 font-jetbrains text-sm">
                      Documents: {vendor.verificationDocs.length} uploaded
                    </p>
                  </div>

                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="cyber-button px-3 py-2 rounded-lg flex items-center space-x-1"
                    >
                      <FaEye />
                      <span>View</span>
                    </motion.button>
                    {vendor.status === 'pending' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleApprove('vendor', vendor.id)}
                          className="bg-green-600 text-white px-3 py-2 rounded-lg flex items-center space-x-1 hover:bg-green-700 transition-colors"
                        >
                          <FaCheckCircle />
                          <span>Approve</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleReject('vendor', vendor.id)}
                          className="bg-red-600 text-white px-3 py-2 rounded-lg flex items-center space-x-1 hover:bg-red-700 transition-colors"
                        >
                          <FaTimesCircle />
                          <span>Reject</span>
                        </motion.button>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="font-orbitron text-2xl font-bold text-white">
              All Users ({mockUsers.length})
            </h2>
            <div className="glass-effect rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-cyber-gray">
                  <tr>
                    <th className="px-6 py-4 text-left font-jetbrains text-cyber-blue">Name</th>
                    <th className="px-6 py-4 text-left font-jetbrains text-cyber-blue">Email</th>
                    <th className="px-6 py-4 text-left font-jetbrains text-cyber-blue">Role</th>
                    <th className="px-6 py-4 text-left font-jetbrains text-cyber-blue">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-cyber-gray hover:bg-cyber-gray/30 transition-colors"
                    >
                      <td className="px-6 py-4 font-jetbrains text-white">{user.name}</td>
                      <td className="px-6 py-4 font-jetbrains text-gray-300">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-jetbrains ${
                          user.role === 'admin' ? 'bg-red-900/50 text-red-400' :
                          user.role === 'vendor' ? 'bg-blue-900/50 text-blue-400' :
                          'bg-green-900/50 text-green-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="cyber-button px-3 py-1 rounded text-sm"
                          >
                            View
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                          >
                            Suspend
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;