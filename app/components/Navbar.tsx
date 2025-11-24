"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo1.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200/50 shadow-sm">
      <div className="w-full max-w-[95%] mx-auto flex items-center justify-between h-20 py-3 px-4 lg:px-8">
        {/* Logo and Brand Name - Using regular img tag */}
        <a href="/" className="flex items-center gap-4 flex-shrink-0">
          <img 
            src={logo.src} 
            alt="FissieE J Helping Hands Foundation Logo"
            style={{width: '50px', height: 'auto'}}
            className=""
          />
          <span className="text-[25px] font-bold text-blue-900">FissieE-J Helping Hands <span className="text-red-600">Foundation </span></span>
        </a>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-10 text-base font-medium">
          <a 
            href="/who-we-are" 
            className="hover:text-green-700 transition-colors duration-200 py-2 px-1 relative group"
          >
            Who We Are
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-700 transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a 
            href="/what-we-do" 
            className="hover:text-green-700 transition-colors duration-200 py-2 px-1 relative group"
          >
            What We Do
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-700 transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a 
            href="/gallery" 
            className="hover:text-green-700 transition-colors duration-200 py-2 px-1 relative group"
          >
            Gallery
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-700 transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a 
            href="/contact" 
            className="hover:text-green-700 transition-colors duration-200 py-2 px-1 relative group"
          >
            Contact Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-700 transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a 
            href="/donate" 
            className="border-2 border-green-700 text-green-700 px-8 py-2.5 rounded-full hover:bg-green-700 hover:text-white transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Donate
          </a>
        </nav>

        {/* Mobile/Tablet Navigation for medium screens */}
        <nav className="hidden md:flex lg:hidden items-center space-x-6 text-sm font-medium">
          <a href="/who-we-are" className="hover:text-green-700 transition-colors">Who We Are</a>
          <a href="/what-we-do" className="hover:text-green-700 transition-colors">What We Do</a>
          <a href="/gallery" className="hover:text-green-700 transition-colors">Gallery</a>
          <a href="/take-action" className="hover:text-green-700 transition-colors">Take Action</a>
          <a href="/contact" className="hover:text-green-700 transition-colors">Contact</a>
          <a 
            href="/donate" 
            className="border-2 border-green-700 text-green-700 px-4 py-1.5 rounded-full hover:bg-green-700 hover:text-white transition-all duration-200 font-semibold text-sm"
          >
            Donate
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-green-700/20"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
          <nav className="container py-6 space-y-4">
            <a 
              href="/who-we-are" 
              className="block py-3 px-4 rounded-lg hover:bg-gray-50 hover:text-green-700 transition-colors text-base font-medium"
              onClick={toggleMenu}
            >
              Who We Are
            </a>
            <a 
              href="/what-we-do" 
              className="block py-3 px-4 rounded-lg hover:bg-gray-50 hover:text-green-700 transition-colors text-base font-medium"
              onClick={toggleMenu}
            >
              What We Do
            </a>
            <a 
              href="/gallery" 
              className="block py-3 px-4 rounded-lg hover:bg-gray-50 hover:text-green-700 transition-colors text-base font-medium"
              onClick={toggleMenu}
            >
              Gallery
            </a>
            <a 
              href="/take-action" 
              className="block py-3 px-4 rounded-lg hover:bg-gray-50 hover:text-green-700 transition-colors text-base font-medium"
              onClick={toggleMenu}
            >
              Take Action
            </a>
            <a 
              href="/contact" 
              className="block py-3 px-4 rounded-lg hover:bg-gray-50 hover:text-green-700 transition-colors text-base font-medium"
              onClick={toggleMenu}
            >
              Contact Us
            </a>
            <a 
              href="/donate" 
              className="block py-3 px-4 bg-green-700 text-white rounded-lg text-center font-bold hover:bg-green-800 transition-colors shadow-md"
              onClick={toggleMenu}
            >
              Donate Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}