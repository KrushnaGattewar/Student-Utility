import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaRobot } from 'react-icons/fa';
import { mockUsers } from '../utils/mockData';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'vendor' | 'admin'>('student');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication
    const user = mockUsers.find(u => u.email === email && u.role === role);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      
      // Redirect based on role
      switch (role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'vendor':
          navigate('/vendor');
          break;
        default:
          navigate('/');
      }
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-effect rounded-xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <FaRobot className="text-6xl text-cyber-blue" />
          </motion.div>
          <h2 className="font-orbitron text-3xl font-bold text-cyber-blue">
            Access Portal
          </h2>
          <p className="text-gray-400 font-jetbrains mt-2">
            Enter your credentials to continue
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="w-full px-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
            >
              <option value="student">Student</option>
              <option value="vendor">Vendor</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">
              Email
            </label>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyber-blue" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-cyber-blue font-jetbrains mb-2">
              Password
            </label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyber-blue" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-cyber-gray border border-cyber-blue rounded-lg text-white font-jetbrains focus:outline-none focus:ring-2 focus:ring-cyber-blue"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-cyber-blue text-black py-3 rounded-lg font-jetbrains font-bold hover:bg-cyber-blue/80 transition-colors"
          >
            Initialize Login Sequence
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400 font-jetbrains text-sm">
            Demo credentials:
          </p>
          <div className="text-xs text-cyber-blue mt-2 space-y-1">
            <div>Student: student@test.com</div>
            <div>Vendor: vendor@test.com</div>
            <div>Admin: admin@test.com</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;