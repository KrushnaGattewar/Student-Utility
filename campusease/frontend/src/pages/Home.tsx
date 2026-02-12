import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaBuilding, FaUtensils, FaTshirt, FaPen } from 'react-icons/fa';
import { mockColleges } from '../utils/mockData';

const Home: React.FC = () => {
  const [selectedCollege, setSelectedCollege] = useState('');
  const navigate = useNavigate();

  const categories = [
    { id: 'hostel', name: 'Hostels', icon: FaBuilding, color: 'cyber-blue' },
    { id: 'mess', name: 'Mess/Hotels', icon: FaUtensils, color: 'cyber-green' },
    { id: 'laundry', name: 'Laundry', icon: FaTshirt, color: 'cyber-purple' },
    { id: 'stationery', name: 'Stationery', icon: FaPen, color: 'cyber-blue' }
  ];

  const handleCategoryClick = (category: string) => {
    if (!selectedCollege) {
      alert('Please select a college first');
      return;
    }
    navigate(`/listings/${category}?college=${selectedCollege}`);
  };

  return (
    <div className="min-h-screen p-8">
      <div className="container mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-orbitron text-5xl font-bold text-cyber-blue mb-4 animate-glow">
            Welcome to CampusEase
          </h1>
          <p className="text-xl text-gray-300 font-jetbrains">
            Your smart dashboard for college facilities and services
          </p>
        </motion.div>

        {/* College Selection */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-effect rounded-xl p-8 mb-12 max-w-2xl mx-auto"
        >
          <h2 className="font-orbitron text-2xl font-bold text-cyber-blue mb-6 text-center">
            Select Your College
          </h2>
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyber-blue" />
            <select
              value={selectedCollege}
              onChange={(e) => setSelectedCollege(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
            >
              <option value="">Choose your college...</option>
              {mockColleges.map((college) => (
                <option key={college.id} value={college.id}>
                  {college.name} - {college.location}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategoryClick(category.id)}
              className="glass-effect rounded-xl p-8 cursor-pointer hover:border-cyber-blue transition-all duration-300 group"
            >
              <div className="text-center">
                <motion.div
                  className={`text-6xl text-${category.color} mb-4 group-hover:animate-pulse`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <category.icon className="mx-auto" />
                </motion.div>
                <h3 className="font-orbitron text-xl font-bold text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-400 font-jetbrains text-sm">
                  Find the best {category.name.toLowerCase()} near your college
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <h2 className="font-orbitron text-3xl font-bold text-cyber-blue mb-8">
            Why Choose CampusEase?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Smart Search', desc: 'AI-powered search with filters' },
              { title: 'Verified Vendors', desc: 'All businesses are admin-verified' },
              { title: 'Real-time Updates', desc: 'Live availability and pricing' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.2 }}
                className="glass-effect rounded-lg p-6"
              >
                <h3 className="font-orbitron text-lg font-bold text-cyber-green mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 font-jetbrains">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;