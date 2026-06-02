/* ============================================
   AdminLayout — Main layout wrapper
   Sidebar + Navbar + Content (Outlet)
   ============================================ */

import { useState, useCallback, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import Navbar from '../components/Navbar/Navbar';
import './AdminLayout.css';

/**
 * AdminLayout wraps the entire dashboard shell:
 * fixed sidebar, fixed navbar, scrollable main content.
 */
const AdminLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* Track mobile breakpoint */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  /* Toggle sidebar collapse/expand (desktop) or mobile open/close */
  const handleToggleSidebar = useCallback(() => {
    if (isMobile) {
      setMobileSidebarOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  }, [isMobile]);

  const handleMobileClose = useCallback(() => {
    setMobileSidebarOpen(false);
  }, []);

  return (
    <div className="admin-layout">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={handleToggleSidebar}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={handleMobileClose}
      />

      <div
        className={`admin-main-wrapper ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
      >
        <Navbar
          collapsed={sidebarCollapsed}
          onToggleSidebar={handleToggleSidebar}
        />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
