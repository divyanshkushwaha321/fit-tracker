// components/Layout/Header.jsx
import React from 'react';
import { Bell, Settings, LogOut, Dumbbell } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">FitTracker</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Bell className="w-5 h-5 text-gray-600 hover:text-purple-600 cursor-pointer" />
            <Settings className="w-5 h-5 text-gray-600 hover:text-purple-600 cursor-pointer" />
            <div className="flex items-center space-x-2">
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-gray-700">{user.name}</span>
            </div>
            <LogOut 
              className="w-5 h-5 text-gray-600 hover:text-red-600 cursor-pointer"
              onClick={onLogout}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
