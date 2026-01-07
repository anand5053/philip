import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Users, Image, Film, Briefcase, UserPlus, Camera, Mail, Home, Award, MessageSquare, Key } from 'lucide-react';
import './admin-styles.css';

const AdminLayout = ({ children }) => {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    window.location.href = '/admin/login';
  };

  const navGroups = [
    {
      title: "Main",
      items: [
        { path: '/admin', label: 'Dashboard', icon: Home },
      ]
    },
    {
      title: "Content Management",
      items: [
        { path: '/admin/contacts', label: 'Contact Management', icon: Mail },
        { path: '/admin/certificates', label: 'Certificates', icon: Award },
        { path: '/admin/students', label: 'Testimonials', icon: Film },
        { path: '/admin/gallery', label: 'Gallery', icon: Camera },
      ]
    },
    {
      title: "Careers",
      items: [
        { path: '/admin/professional-inquiries', label: 'Professional Inquiries', icon: MessageSquare },
        { path: '/admin/careers', label: 'Career Listings', icon: Briefcase },
        { path: '/admin/career-applications', label: 'Career Applications', icon: UserPlus },
      ]
    },
    {
      title: "Account",
      items: [
        { path: '/admin/change-password', label: 'Change Password', icon: Key },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-gray-900 border-r border-gray-800 z-50">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-2xl font-bold text-white flex items-center">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              Philips Piano
            </h1>
            <p className="text-gray-400 text-xs mt-1">Admin Panel</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            {navGroups.map((group, index) => (
              <div key={index} className="mb-6">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3 px-2">
                  {group.title}
                </h3>
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                            isActive
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                          }`}
                        >
                          <Icon className="w-5 h-5 flex-shrink-0" />
                          <span className="font-medium truncate">{item.label}</span>
                        </Link>
                      </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </nav>

              {/* Logout */}
              <div className="p-4 border-t border-gray-800">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="ml-64">
            <div className="p-6">
              {/* Breadcrumb and Page Info */}
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    {location.pathname !== '/admin' && (
                      <nav className="text-sm mb-2">
                        <ol className="list-none p-0 inline-flex">
                          <li className="flex items-center">
                            <Link to="/admin" className="text-emerald-400 hover:text-emerald-300">
                              Dashboard
                            </Link>
                            <svg className="fill-current w-3 h-3 mx-3 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                              <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
                            </svg>
                          </li>
                          <li className="flex items-center">
                            <span className="text-gray-400 capitalize">
                              {location.pathname.split('/').pop().replace('-', ' ')}
                            </span>
                          </li>
                        </ol>
                      </nav>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-sm">
                      {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
              </div>
              
              {children}
            </div>
          </div>
        </div>
      );
    };

    export default AdminLayout;