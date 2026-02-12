import React from 'react';
import { motion } from 'framer-motion';
import { FaCog, FaCircuit, FaRobot } from 'react-icons/fa';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-cyber-dark relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 circuit-bg"></div>
      
      {/* Floating Gears */}
      <motion.div
        className="fixed top-10 right-10 text-cyber-blue opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <FaCog size={60} />
      </motion.div>
      
      <motion.div
        className="fixed bottom-20 left-10 text-cyber-purple opacity-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <FaCircuit size={40} />
      </motion.div>
      
      <motion.div
        className="fixed top-1/2 left-5 text-cyber-green opacity-20"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaRobot size={50} />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Layout;