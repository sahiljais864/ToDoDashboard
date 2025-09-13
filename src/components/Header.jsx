import React from 'react';

const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">📋</span>
            </div>
            <h1 className="text-xl font-bold">Task Management Dashboard</h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
