// import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo + Brand */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="logo" className="w-10 h-10 object-contain" />
          <h1 className="text-2xl font-bold text-white tracking-wide">
            SkinNet <span className="text-blue-500">AI</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-gray-400 font-medium">
          <Link 
            to="/" 
            className="hover:text-white transition-all duration-300"
          >
            Home
          </Link>

          <Link 
            to="/about" 
            className="hover:text-white transition-all duration-300"
          >
            About
          </Link>

          <Link 
            to="/upload" 
            className="hover:text-white transition-all duration-300"
          >
            Upload
          </Link>

          <Link
            to="/chatbot"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
          >
            AI Chatbot
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
