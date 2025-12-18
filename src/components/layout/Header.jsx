import React from 'react';
import { Database, LogOut } from 'lucide-react';

  const getFirstNameFromEmail = (email) => {
  const [prefix] = email.split('@');
  return prefix.replace(/[0-9]/g, '').split(/[._]/)[0];
  };

function Header({ user, onLogout }) {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <Database className="text-blue-500" />         {/*kalau logo pakai gambar sendiri*/}{/* <img src="/logo.png" alt="Logo" className="h-10 w-10 rounded-full" /> */}
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-500">
          Welcome, {getFirstNameFromEmail(user.email)}
        </span>
        <button onClick={onLogout} className="text-red-500 flex items-center">
          <LogOut className="w-4 h-4 mr-1" /> Logout
        </button>
      </div>
    </header>
  );
}

export default Header;