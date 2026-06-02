/* ============================================
   Navbar Component — Premium Admin Panel
   Fixed top navbar with glassmorphism & profile dropdown
   ============================================ */

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MdMenu,
  MdSearch,
  MdNotificationsNone,
  MdPerson,
  MdSettings,
  MdLogout,
  MdKeyboardArrowDown,
} from 'react-icons/md';
import gsap from 'gsap';
import { slideDown } from '../../animations/gsapAnimations';
import './Navbar.css';

/**
 * Navbar component with glassmorphism, search, and profile dropdown
 */
const Navbar = ({ collapsed, onToggleSidebar }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const navbarRef = useRef(null);
  const dropdownRef = useRef(null);

  /* Entrance animation on mount */
  useEffect(() => {
    if (navbarRef.current) {
      slideDown(navbarRef.current);
    }
  }, []);

  /* Close dropdown when clicking outside */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      ref={navbarRef}
      className={`admin-navbar ${collapsed ? 'sidebar-collapsed' : ''}`}
    >
      {/* Left section */}
      <div className="navbar-left">
        <button
          className="navbar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          id="sidebar-toggle"
        >
          <MdMenu />
        </button>

        {/* Search */}
        <div className="navbar-search">
          <MdSearch className="navbar-search-icon" />
          <input
            type="text"
            className="form-control navbar-search-input"
            placeholder="Search anything..."
            aria-label="Search"
            id="navbar-search"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="navbar-right">
        {/* Notification Bell */}
        <button
          className="navbar-icon-btn"
          aria-label="Notifications"
          id="navbar-notifications"
        >
          <MdNotificationsNone />
          <span className="navbar-icon-badge" />
        </button>

        {/* Profile Dropdown */}
        <div className="navbar-profile" ref={dropdownRef}>
          <button
            className="navbar-profile-trigger"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
            id="navbar-profile-trigger"
          >
            <div className="navbar-profile-avatar">DD</div>
            <div className="navbar-profile-info">
              <div className="navbar-profile-name">Dipendra Nath Das</div>
              <div className="navbar-profile-email">admin@example.com</div>
            </div>
            <MdKeyboardArrowDown
              className={`navbar-profile-arrow ${profileOpen ? 'open' : ''}`}
            />
          </button>

          {/* Dropdown */}
          <div
            className={`navbar-profile-dropdown ${profileOpen ? 'show' : ''}`}
          >
            <div className="navbar-profile-dropdown-header">
              <div className="navbar-profile-dropdown-name">Dipendra Nath Das</div>
              <div className="navbar-profile-dropdown-email">admin@example.com</div>
            </div>
            <Link
              to="/settings/profile"
              className="navbar-profile-dropdown-item"
              onClick={() => setProfileOpen(false)}
            >
              <MdPerson /> Profile
            </Link>
            <Link
              to="/settings"
              className="navbar-profile-dropdown-item"
              onClick={() => setProfileOpen(false)}
            >
              <MdSettings /> Settings
            </Link>
            <div className="navbar-profile-dropdown-divider" />
            <button className="navbar-profile-dropdown-item danger">
              <MdLogout /> Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
