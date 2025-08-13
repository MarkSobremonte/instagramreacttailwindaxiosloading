import React from 'react';
import { Camera, Home, Search, PlusSquare, User, Heart } from 'lucide-react';

function Header({ onNewPost }) {
  return (
    <header className="bg-white border-b border-gray-300 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Camera size={24} className="text-gray-800 mr-2" />
          <h1 className="text-xl font-semibold tracking-tight">SnapGram</h1>
        </div>
        <div className="hidden sm:flex flex-1 max-w-xs mx-8">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
              <Search size={16} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search" className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-transparent"/>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Home size={22} className="text-gray-700" />
          </button>
          <button onClick={onNewPost} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <PlusSquare size={22} className="text-gray-700" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Heart size={22} className="text-gray-700" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header
