import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, User, FileText, Ticket, MessageCircle, Activity } from 'lucide-react';

export const Sidebar = ({ role }) => {
  const location = useLocation();

  const getNavItems = () => {
    const basePath = `/${role}`;
    if (role === 'client') {
      return [
        { name: 'Account', path: `${basePath}/account`, icon: User },
        { name: 'Apply', path: `${basePath}/apply`, icon: FileText },
        { name: 'Tickets', path: `${basePath}/tickets`, icon: Ticket },
        { name: 'Chat', path: `${basePath}/chat`, icon: MessageCircle },
      ];
    } else {
      return [
        { name: 'Review', path: `${basePath}/review`, icon: FileText },
        { name: 'Tickets', path: `${basePath}/tickets`, icon: Ticket },
        { name: 'Reports', path: `${basePath}/reports`, icon: Activity },
        { name: 'Chat', path: `${basePath}/chat`, icon: MessageCircle },
      ];
    }
  };

  const navItems = getNavItems();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-white border border-r border-gray-100 flex flex-col h-screen">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-gray-100 flex justify-center">
        <img src="/echo-logo.png" alt="ECHO" className="w-16 h-16" />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive(item.path)
                  ? 'bg-green-50 text-emerald-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <IconComponent size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Promotional Card */}
      <div className="px-4 py-6 border-t border-gray-100">
        <div className="bg-emerald-700 rounded-xl px-4 py-5 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Download size={20} />
            <span className="font-semibold">Download Our App</span>
          </div>
          <p className="text-sm text-emerald-100 mb-4">
            Get real-time updates on your credentials
          </p>
          <button className="w-full bg-white text-emerald-700 py-2 rounded-lg font-semibold text-sm hover:bg-emerald-50 transition">
            Download Now
          </button>
        </div>
      </div>
    </div>
  );
};