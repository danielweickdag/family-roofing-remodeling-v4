import React from 'react';

import logo from '../assets/TRANSPARENT PNG FILE copy.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <p className="text-sm text-gray-400 mr-2">Designed & Developed by</p>
            <img src={logo} alt="BLVCK DLPHN GROUP Logo" className="h-10" />
            <div className="ml-4 text-center">
              <p className="text-sm">Empower your Brand</p>
              <p className="text-xs text-gray-400">danielw@blvckdlphn.com | (708) 244-3552</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">&copy; 2024 Family Roofing and Remodeling. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
