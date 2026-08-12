import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  CreditCard, 
  Home, 
  Settings, 
  MoreVertical,
  Sun,
  Moon,
  UserCheck,
  Bell,
  FileText,
  HelpCircle,
  LogOut,
  ShieldAlert
} from 'lucide-react';

export default function Header({ 
  activeTab = 'Patients', 
  onTabChange, 
  theme = 'light', 
  onToggleTheme,
  onActionToast 
}) {
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);

  const navItems = [
    { name: 'Overview', icon: Home },
    { name: 'Patients', icon: Users },
    { name: 'Schedule', icon: Calendar },
    { name: 'Message', icon: MessageSquare },
    { name: 'Transactions', icon: CreditCard },
  ];

  const handleSettingsClick = (option) => {
    setShowSettingsDropdown(false);
    onActionToast && onActionToast(`${option} opened`);
  };

  const handleMoreClick = (option) => {
    setShowMoreDropdown(false);
    onActionToast && onActionToast(`${option} selected`);
  };

  return (
    <header className="app-header">
      {/* Brand Logo */}
      <a href="#" className="brand-logo" onClick={(e) => { e.preventDefault(); onTabChange && onTabChange('Patients'); }}>
        <svg width="196" height="48" viewBox="0 0 196 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_1_2)">
            <path d="M18.8 38.6C26.532 38.6 32.8 32.332 32.8 24.6C32.8 16.868 26.532 10.6 18.8 10.6C11.068 10.6 4.8 16.868 4.8 24.6C4.8 32.332 11.068 38.6 18.8 38.6Z" fill="#01F0D0"/>
            <path d="M26.4 20.4H20.8V14.8C20.8 13.7 19.9 12.8 18.8 12.8C17.7 12.8 16.8 13.7 16.8 14.8V20.4H11.2C10.1 20.4 9.2 21.3 9.2 22.4V26.8C9.2 27.9 10.1 28.8 11.2 28.8H16.8V34.4C16.8 35.5 17.7 36.4 18.8 36.4C19.9 36.4 20.8 35.5 20.8 34.4V28.8H26.4C27.5 28.8 28.4 27.9 28.4 26.8V22.4C28.4 21.3 27.5 20.4 26.4 20.4Z" fill="#072635"/>
          </g>
          <text x="44" y="32" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="24" fill="var(--text-primary)">TechCare</text>
        </svg>
      </a>

      {/* Center Navigation Links */}
      <nav>
        <ul className="nav-links">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <li key={item.name}>
                <a 
                  href="#" 
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onTabChange && onTabChange(item.name);
                  }}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Right User Profile & Action Dropdowns */}
      <div className="user-profile-widget" style={{ position: 'relative' }}>
        <button 
          className="icon-btn theme-toggle-btn" 
          onClick={onToggleTheme} 
          aria-label="Toggle dark/light theme"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <img 
          src="https://fedskillstest.ct.digital/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png" 
          alt="Dr. Simmons" 
          className="user-avatar"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&auto=format&fit=crop&q=80';
          }}
        />
        <div className="user-info">
          <span className="user-name">Dr. Simmons</span>
          <span className="user-title">General Practitioner</span>
        </div>
        <div className="divider-vertical"></div>

        <div className="action-buttons" style={{ position: 'relative' }}>
          {/* Settings Button */}
          <button 
            className={`icon-btn ${showSettingsDropdown ? 'active-icon' : ''}`} 
            aria-label="Settings"
            title="Settings"
            onClick={() => {
              setShowSettingsDropdown(!showSettingsDropdown);
              setShowMoreDropdown(false);
            }}
          >
            <Settings size={20} />
          </button>

          {/* Settings Dropdown */}
          {showSettingsDropdown && (
            <div className="header-action-dropdown">
              <div className="dropdown-header-title">Doctor Settings</div>
              <button onClick={() => handleSettingsClick('Dr. Simmons Profile')}>
                <UserCheck size={16} /> Profile Preferences
              </button>
              <button onClick={() => handleSettingsClick('Notifications')}>
                <Bell size={16} /> Notifications
              </button>
              <button onClick={() => handleSettingsClick('Clinical Export')}>
                <FileText size={16} /> Export Clinical Summary
              </button>
            </div>
          )}

          {/* More Options Button */}
          <button 
            className={`icon-btn ${showMoreDropdown ? 'active-icon' : ''}`} 
            aria-label="More options"
            title="More Options"
            onClick={() => {
              setShowMoreDropdown(!showMoreDropdown);
              setShowSettingsDropdown(false);
            }}
          >
            <MoreVertical size={20} />
          </button>

          {/* More Options Dropdown */}
          {showMoreDropdown && (
            <div className="header-action-dropdown">
              <div className="dropdown-header-title">Quick Actions</div>
              <button onClick={() => handleMoreClick('Help & Support')}>
                <HelpCircle size={16} /> Help & Support
              </button>
              <button onClick={() => handleMoreClick('System Health Report')}>
                <ShieldAlert size={16} /> System Diagnostics
              </button>
              <div className="dropdown-divider"></div>
              <button onClick={() => handleMoreClick('Log Out')} style={{ color: '#FF708B' }}>
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
