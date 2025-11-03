import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div 
      className="min-h-screen bg-[#0A101C] text-white font-sans"
      style={{'--shadow-orange': '0 0 15px rgba(243, 128, 32, 0.5)'}}
    >
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout;