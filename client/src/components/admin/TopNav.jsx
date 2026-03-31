import { Menu, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TopNav = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <header className="bg-white shadow flex justify-between items-center px-6 py-4">
      <button 
        onClick={toggleSidebar}
        className="text-gray-600 hover:text-indigo-600 focus:outline-none lg:hidden"
      >
        <Menu size={24} />
      </button>

      <div className="flex-1 lg:hidden text-center text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
        Admin
      </div>

      <div className="hidden lg:block text-2xl font-bold text-gray-800">
        School Overview
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600 transition">
          <User size={20} />
          <span className="hidden sm:inline font-medium text-sm">Hello, Admin</span>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 hover:text-red-700 transition"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default TopNav;
