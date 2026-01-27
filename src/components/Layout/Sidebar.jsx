import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, Image, Mic, BarChart3, Clock } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: <Home size={20} />, label: 'Home' },
    { path: '/text', icon: <MessageSquare size={20} />, label: 'Text Analysis' },
    { path: '/face', icon: <Image size={20} />, label: 'Face Detection' },
    { path: '/speech', icon: <Mic size={20} />, label: 'Speech Analysis' },
    { path: '/dashboard', icon: <BarChart3 size={20} />, label: 'Dashboard' },
    { path: '/history', icon: <Clock size={20} />, label: 'History' },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;