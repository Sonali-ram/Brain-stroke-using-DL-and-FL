import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="bg-gray-900/50 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <Link to="/" className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              NeuroXVision
            </Link>
          </motion.div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              <NavLink to="/">Dashboard</NavLink>
              <NavLink to="/upload">Upload</NavLink>
              <NavLink to="/performance">Performance</NavLink>
              <NavLink to="/reports">Reports</NavLink>
            </div>
          </div>
          
          <div className="flex items-center">
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,246,255,0.3)]">
              Secure Mode
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, children }) => {
  return (
    <Link
      to={to}
      className="text-gray-300 hover:bg-gray-800 hover:text-cyan-400 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
    >
      {children}
    </Link>
  );
};

export default Navbar;