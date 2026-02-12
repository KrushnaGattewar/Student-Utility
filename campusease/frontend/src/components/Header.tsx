import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaCog } from 'react-icons/fa';

interface HeaderProps {
  user?: { name: string; role: string } | null;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass-effect border-b border-cyber-blue/30 p-4"
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <FaCog className="text-cyber-blue text-3xl" />
            </motion.div>
            <h1 className="font-orbitron text-2xl font-bold text-cyber-blue">
              CampusEase
            </h1>
          </motion.div>
        </Link>

        <nav className="flex items-center space-x-6">
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-cyber-blue font-jetbrains">
                {user.name} ({user.role})
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogout}
                className="cyber-button px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </motion.button>
            </div>
          ) : (
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
                className="cyber-button px-6 py-2 rounded-lg"
              >
                Login
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
                className="bg-cyber-blue text-black px-6 py-2 rounded-lg font-semibold hover:bg-cyber-blue/80 transition-colors"
              >
                Register
              </motion.button>
            </div>
          )}
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;