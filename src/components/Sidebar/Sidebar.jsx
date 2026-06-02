/* ============================================
   Sidebar Component — Premium Admin Panel
   Full-featured sidebar with dropdown menus & GSAP animations
   ============================================ */

import { useState, useRef, useCallback, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  MdDashboard,
  MdAnalytics,
  MdShoppingCart,
  MdBarChart,
  MdSettings,
  MdInventory,
  MdKeyboardArrowDown,
  MdPeople,
  MdPersonAdd,
  MdAdminPanelSettings,
  MdCategory,
  MdListAlt,
  MdWarehouse,
  MdPerson,
  MdSecurity,
  MdNotifications,
} from 'react-icons/md';
import { HiSparkles } from 'react-icons/hi2';
import { dropdownToggle } from '../../animations/gsapAnimations';
import './Sidebar.css';

/* Menu configuration */
const menuItems = [
  {
    label: 'Main',
    items: [
      { name: 'Dashboard', icon: MdDashboard, path: '/' },
      { name: 'Analytics', icon: MdAnalytics, path: '/analytics' },
    ],
  },
  {
    label: 'Management',
    items: [
      {
        name: 'Users',
        icon: MdPeople,
        children: [
          { name: 'All Users', icon: MdPeople, path: '/users/all' },
          { name: 'Add User', icon: MdPersonAdd, path: '/users/add' },
          { name: 'User Roles', icon: MdAdminPanelSettings, path: '/users/roles' },
        ],
      },
      {
        name: 'Products',
        icon: MdInventory,
        children: [
          { name: 'Product List', icon: MdListAlt, path: '/products/list' },
          { name: 'Categories', icon: MdCategory, path: '/products/categories' },
          { name: 'Inventory', icon: MdWarehouse, path: '/products/inventory' },
        ],
      },
      { name: 'Orders', icon: MdShoppingCart, path: '/orders' },
    ],
  },
  {
    label: 'Reports & Settings',
    items: [
      { name: 'Reports', icon: MdBarChart, path: '/reports' },
      {
        name: 'Settings',
        icon: MdSettings,
        children: [
          { name: 'Profile', icon: MdPerson, path: '/settings/profile' },
          { name: 'Security', icon: MdSecurity, path: '/settings/security' },
          { name: 'Notifications', icon: MdNotifications, path: '/settings/notifications' },
        ],
      },
    ],
  },
];

/**
 * Sidebar component with collapsible navigation and dropdown submenus
 */
const Sidebar = ({ collapsed, onToggle, mobileOpen, onMobileClose }) => {
  const [openDropdowns, setOpenDropdowns] = useState({});
  const submenuRefs = useRef({});
  const arrowRefs = useRef({});
  const location = useLocation();

  /* Auto-open dropdown if a child route is active */
  useEffect(() => {
    const newOpen = {};
    menuItems.forEach((group) => {
      group.items.forEach((item) => {
        if (item.children) {
          const isChildActive = item.children.some(
            (child) => location.pathname === child.path
          );
          if (isChildActive) {
            newOpen[item.name] = true;
          }
        }
      });
    });
    setOpenDropdowns((prev) => ({ ...prev, ...newOpen }));
  }, [location.pathname]);

  /* Toggle a dropdown submenu */
  const handleDropdownToggle = useCallback((name) => {
    setOpenDropdowns((prev) => {
      const isOpen = !prev[name];
      const submenu = submenuRefs.current[name];
      const arrow = arrowRefs.current[name];
      if (submenu) {
        dropdownToggle(submenu, arrow, isOpen);
      }
      return { ...prev, [name]: isOpen };
    });
  }, []);

  /* Check if a parent menu item has an active child */
  const isParentActive = (item) => {
    if (!item.children) return false;
    return item.children.some((child) => location.pathname === child.path);
  };

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'show' : ''}`}
        onClick={onMobileClose}
        aria-hidden="true"
      />

      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <HiSparkles />
          </div>
          <span className="sidebar-logo-text">AdminPanel</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {menuItems.map((group) => (
            <div key={group.label}>
              <div className="sidebar-label">{group.label}</div>
              {group.items.map((item) => (
                <div key={item.name} className="sidebar-menu-item">
                  {/* Menu item with children (dropdown) */}
                  {item.children ? (
                    <>
                      <button
                        className={`sidebar-menu-link ${isParentActive(item) ? 'active' : ''}`}
                        onClick={() => handleDropdownToggle(item.name)}
                        aria-expanded={!!openDropdowns[item.name]}
                      >
                        <span className="sidebar-menu-icon">
                          <item.icon />
                        </span>
                        <span className="sidebar-menu-text">{item.name}</span>
                        <span
                          className="sidebar-arrow"
                          ref={(el) => (arrowRefs.current[item.name] = el)}
                        >
                          <MdKeyboardArrowDown />
                        </span>
                      </button>
                      <div
                        className="sidebar-submenu"
                        ref={(el) => (submenuRefs.current[item.name] = el)}
                        style={{
                          display: openDropdowns[item.name] ? 'block' : 'none',
                          height: openDropdowns[item.name] ? 'auto' : 0,
                        }}
                      >
                        {item.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            className={({ isActive }) =>
                              `sidebar-submenu-link ${isActive ? 'active' : ''}`
                            }
                            onClick={onMobileClose}
                          >
                            {child.name}
                          </NavLink>
                        ))}
                      </div>
                    </>
                  ) : (
                    /* Simple menu item (no children) */
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `sidebar-menu-link ${isActive ? 'active' : ''}`
                      }
                      onClick={onMobileClose}
                      end={item.path === '/'}
                    >
                      <span className="sidebar-menu-icon">
                        <item.icon />
                      </span>
                      <span className="sidebar-menu-text">{item.name}</span>
                    </NavLink>
                  )}
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-footer-info">
            <div className="sidebar-footer-avatar">DD</div>
            <div className="sidebar-footer-details">
              <div className="sidebar-footer-name">Dipendra N.</div>
              <div className="sidebar-footer-role">Administrator</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
