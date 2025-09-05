import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Home", "Menu", "Cart", "About", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-lg z-50">
      {/* Left Section - Logo + Hamburger */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-yellow-500 tracking-wide">
          🍔 BurgerHub
        </Link>

        {/* Hamburger Menu (mobile only) */}
        <div
          className="md:hidden w-7 h-7 cursor-pointer flex flex-col justify-center items-center gap-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className={`w-6 h-0.5 bg-white rounded transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}></div>
          <div className={`w-6 h-0.5 bg-white rounded transition-all ${menuOpen ? "opacity-0" : ""}`}></div>
          <div className={`w-6 h-0.5 bg-white rounded transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></div>
        </div>

        {/* Search Box */}
        <div className="relative hidden md:block">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600">
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="Search"
            className="bg-white/90 text-gray-900 placeholder-gray-600 pl-10 pr-4 py-2 rounded-lg text-sm font-medium shadow-md focus:ring-2 focus:ring-yellow-500 outline-none transition-all"
          />
        </div>
      </div>

      {/* Navigation Links (desktop) */}
      <div className="hidden md:flex items-center gap-10">
        {navItems.map((item, i) => (
          <Link
            key={i}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="relative text-white font-medium px-3 py-2 rounded-md transition-all duration-300 hover:text-yellow-500 group"
          >
            {item}
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* User Icon with Dropdown */}
      <div className="relative group">
        <div className="w-8 h-8 cursor-pointer rounded-full border-2 border-yellow-500 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-yellow-500">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Dropdown */}
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-1 transform transition-all">
          <Link to="/profile" className="block px-4 py-2 text-gray-800 hover:bg-yellow-100">Profile</Link>
          <Link to="/settings" className="block px-4 py-2 text-gray-800 hover:bg-yellow-100">Settings</Link>
          <button className="w-full text-left px-4 py-2 text-gray-800 hover:bg-red-100">Logout</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-900 flex flex-col items-center gap-6 py-6 md:hidden z-40">
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="text-white text-lg font-medium hover:text-yellow-500 transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
          <Link
            to="/settings"
            className="text-white text-lg font-medium hover:text-yellow-500 transition-all"
            onClick={() => setMenuOpen(false)}
          >
            Settings
          </Link>
        </div>
      )}
    </nav>
  );
}
