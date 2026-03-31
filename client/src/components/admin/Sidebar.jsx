import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, UserCheck, Bell, Image as ImageIcon, Settings, Globe } from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const links = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Homepage Content', path: '/admin/homepage', icon: <Globe size={20} /> },
    { name: 'Students', path: '/admin/students', icon: <Users size={20} /> },
    { name: 'Teachers', path: '/admin/teachers', icon: <UserCheck size={20} /> },
    { name: 'Classes', path: '/admin/classes', icon: <BookOpen size={20} /> },
    { name: 'Notices', path: '/admin/notices', icon: <Bell size={20} /> },
    { name: 'Gallery', path: '/admin/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div
      className={`fixed inset-y-0 left-0 bg-gray-900 text-white w-64 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 lg:static lg:block transition-transform duration-300 ease-in-out z-20`}
    >
      <div className="flex items-center justify-center p-6 bg-gray-900 border-b border-gray-800">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
          Admin Panel
        </h2>
      </div>

      <nav className="mt-6 px-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/admin'} // Ensure exactly matches for Dashboard
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            {link.icon}
            <span className="font-medium">{link.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="absolute bottom-0 w-full p-4 border-t border-gray-800 text-center text-sm text-gray-500">
        © 2026 Mahatma Gandhi School
      </div>
    </div>
  );
};

export default Sidebar;
