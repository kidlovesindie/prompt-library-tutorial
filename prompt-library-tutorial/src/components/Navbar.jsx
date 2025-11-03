import React from 'react';
import { NavLink } from 'react-router-dom';
// NEW: Import the Rocket icon
import { Rocket } from 'lucide-react';

const Navbar = () => {
  const linkStyles = "px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const activeLinkStyles = "bg-white/10 text-white";
  const inactiveLinkStyles = "text-gray-400 hover:bg-white/5 hover:text-white";

  return (
    <header className="sticky top-0 z-20 bg-[#0A101C]/80 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-4xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Left side: Logo */}
        <div className="flex items-center">
          <img 
            src="/CF_logo_horizontal_whitetype.png" 
            alt="Cloudflare Logo" 
            className="h-7"
          />
        </div>
        
        {/* Center: Navigation Links */}
        <div className="flex items-center gap-4">
          <NavLink to="/" end className={({ isActive }) => `${linkStyles} ${isActive ? activeLinkStyles : inactiveLinkStyles}`}>
            Prompts
          </NavLink>
          <NavLink to="/charts" className={({ isActive }) => `${linkStyles} ${isActive ? activeLinkStyles : inactiveLinkStyles}`}>
            Charts
          </NavLink>
        </div>

        {/* NEW: Right side now contains the Launch Gemini button */}
        <div className="flex items-center">
          <a 
            href="https://gemini.google.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 bg-[#4285F4] hover:bg-blue-500 text-white"
          >
            <Rocket className="w-4 h-4 mr-2" />
            Launch Gemini
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;