import React from 'react';
// Ahitsy ny CogIcon ho Cog6ToothIcon satria io no anarana marina ao amin'ny Heroicons
import { HomeIcon, BookOpenIcon, UsersIcon, ChartBarIcon, Cog6ToothIcon, ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';

const Sidebar = () => {
  return (
    <div className="w-64 bg-white h-screen fixed top-0 left-0 shadow-md p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center mb-6 px-4">
          {/* Aza adino ny mametraka fichier logo.png ao amin'ny fampirimana 'public' anao */}
          <img src="/logo.png" alt="Logo" className="h-8 mr-2" />
          <h2 className="text-xl font-bold text-gray-800">Acte Civile</h2>
        </div>
        <nav>
          <ul>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-blue-100 hover:text-blue-700 font-medium">
                <HomeIcon className="h-4 w-4 mr-2" />
                Tableau de bord
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-blue-100 hover:text-blue-700 font-medium">
                <BookOpenIcon className="h-4 w-4 mr-2" />
                Actes de Naissance
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-blue-100 hover:text-blue-700 font-medium">
                <BookOpenIcon className="h-4 w-4 mr-2" />
                Actes de Décès
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-blue-100 hover:text-blue-700 font-medium">
                <UsersIcon className="h-4 w-4 mr-2" />
                Utilisateurs
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-blue-100 hover:text-blue-700 font-medium">
                <ChartBarIcon className="h-4 w-4 mr-2" />
                Rapports
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div>
        <hr className="my-4" />
        <ul>
          <li className="mb-2">
            <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-blue-100 hover:text-blue-700 font-medium">
              {/* Ampiasaina ny Cog6ToothIcon marina */}
              <Cog6ToothIcon className="h-4 w-4 mr-2" />
              Paramètres
            </a>
          </li>
          <li className="mb-2">
            <a href="#" className="flex items-center p-2 text-gray-700 rounded-md hover:bg-red-100 hover:text-red-700 font-medium">
              <ArrowLeftOnRectangleIcon className="h-4 w-4 mr-2" />
              Déconnexion
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;