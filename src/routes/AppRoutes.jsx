/* ============================================
   App Routes — React Router configuration
   ============================================ */

import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
import Analytics from '../pages/Analytics/Analytics';
import Users from '../pages/Users/Users';
import Products from '../pages/Products/Products';
import Orders from '../pages/Orders/Orders';
import Reports from '../pages/Reports/Reports';
import Settings from '../pages/Settings/Settings';

/**
 * Application routes — all wrapped in AdminLayout
 */
const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Analytics */}
        <Route path="/analytics" element={<Analytics />} />

        {/* Users */}
        <Route path="/users/all" element={<Users />} />
        <Route path="/users/add" element={<Users />} />
        <Route path="/users/roles" element={<Users />} />

        {/* Products */}
        <Route path="/products/list" element={<Products />} />
        <Route path="/products/categories" element={<Products />} />
        <Route path="/products/inventory" element={<Products />} />

        {/* Orders */}
        <Route path="/orders" element={<Orders />} />

        {/* Reports */}
        <Route path="/reports" element={<Reports />} />

        {/* Settings */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/profile" element={<Settings />} />
        <Route path="/settings/security" element={<Settings />} />
        <Route path="/settings/notifications" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
