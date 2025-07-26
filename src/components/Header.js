import React from 'react';
import { BellIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const Header = () => {
  return (
    <header className="bg-white shadow-sm p-4 flex items-center justify-between">
      <div className="relative flex items-center w-96">
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3" />
        <input
          type="text"
          placeholder="Rechercher..."
          className="pl-10 pr-4 py-2 w-full rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-gray-100">
          <BellIcon className="h-6 w-6 text-gray-600" />
        </button>
        <div className="flex items-center">
          <img
            src="https://via.placeholder.com/40" // Sarin'ny profil
            alt="User Avatar"
            className="w-10 h-10 rounded-full mr-2"
          />
          <span className="text-gray-700 font-medium">Rakoto</span>
        </div>
      </div>
    </header>
  );
};

export default Header;