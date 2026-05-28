import React, { useState } from 'react';
import logo from '../assets/Family-Roofing-&-Remodeling-Logo.png';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white text-green-900 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <a href="#">
            <img className="h-16" src={logo} alt="Family Roofing and Remodeling" />
          </a>
        </div>

        {/* Desktop Nav & Phone */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="flex items-center space-x-6">
            <a href="#services" className="text-green-900 hover:text-green-700 font-semibold">Services</a>
            <a href="#about" className="text-green-900 hover:text-green-700 font-semibold">About</a>
            <a href="/projects" className="text-green-900 hover:text-green-700 font-semibold">Projects</a>
            <a href="#contact" className="text-green-900 hover:text-green-700 font-semibold">Contact</a>
          </nav>
          <div className="text-right">
            <a href="tel:6307451335" className="bg-green-900 text-white px-5 py-2 rounded-full font-bold hover:bg-green-800 transition-colors duration-300">(630) 745-1335</a>
            <p className="text-sm text-gray-600 mt-1">Residential & Commercial</p>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-green-900 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white">
          <nav className="flex flex-col items-center space-y-4 py-4">
            <a href="#services" className="hover:text-green-700 font-semibold">Services</a>
            <a href="#about" className="hover:text-green-700 font-semibold">About</a>
            <a href="#" className="hover:text-green-700 font-semibold">Residential & Commercial</a>
            <a href="#contact" className="hover:text-green-700 font-semibold">Contact</a>
            <a href="tel:6307451335" className="bg-green-900 text-white px-5 py-2 rounded-full font-bold hover:bg-green-800 transition-colors duration-300">(630) 745-1335</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
