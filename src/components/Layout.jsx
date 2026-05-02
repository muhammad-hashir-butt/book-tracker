import React from 'react';
import { useAuth } from '../context/AuthContext'; // Path fixed here

const Layout = ({ children }) => {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">📚 BookTracker</h1>
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 hidden md:block">{user.email}</span>
            <button 
              onClick={logout}
              className="text-sm bg-red-50 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-100 transition"
            >
              Logout
            </button>
          </div>
        )}
      </nav>
      <main className="p-4 md:p-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
