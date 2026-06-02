/* ============================================
   Dashboard Page — Main content area
   Stat cards, activity, tables, charts placeholder
   ============================================ */

import { useEffect, useRef } from 'react';
import {
  MdAttachMoney,
  MdShoppingCart,
  MdTrendingUp,
  MdBarChart,
  MdPerson,
  MdShoppingBag,
  MdStar,
  MdCheckCircle,
  MdLocalShipping,
} from 'react-icons/md';
import { FiUsers } from 'react-icons/fi';
import PageHeader from '../../components/Common/PageHeader';
import StatCard from '../../components/DashboardCards/StatCard';
import { staggerCards, fadeInSections } from '../../animations/gsapAnimations';
import './Dashboard.css';

/* Sample data */
const statsData = [
  {
    icon: MdAttachMoney,
    title: 'Total Revenue',
    value: '$54,230',
    change: '+12.5%',
    positive: true,
    color: 'blue',
    progress: 75,
  },
  {
    icon: FiUsers,
    title: 'Total Users',
    value: '2,845',
    change: '+8.2%',
    positive: true,
    color: 'purple',
    progress: 62,
  },
  {
    icon: MdShoppingCart,
    title: 'Total Orders',
    value: '1,423',
    change: '-3.1%',
    positive: false,
    color: 'cyan',
    progress: 48,
  },
  {
    icon: MdTrendingUp,
    title: 'Growth Rate',
    value: '89.2%',
    change: '+4.7%',
    positive: true,
    color: 'green',
    progress: 89,
  },
];

const recentActivity = [
  {
    icon: MdPerson,
    color: 'blue',
    text: '<strong>John Doe</strong> placed a new order #1234',
    time: '2 minutes ago',
  },
  {
    icon: MdCheckCircle,
    color: 'green',
    text: 'Order <strong>#1230</strong> was delivered successfully',
    time: '15 minutes ago',
  },
  {
    icon: MdStar,
    color: 'purple',
    text: '<strong>Sarah Connor</strong> left a 5-star review',
    time: '1 hour ago',
  },
  {
    icon: MdShoppingBag,
    color: 'cyan',
    text: 'New product <strong>"Premium Headphones"</strong> added',
    time: '3 hours ago',
  },
  {
    icon: MdLocalShipping,
    color: 'orange',
    text: 'Shipment <strong>#SHP-4521</strong> is out for delivery',
    time: '5 hours ago',
  },
];

const recentOrders = [
  { id: '#ORD-7841', customer: 'Rahul Sharma', product: 'MacBook Pro 16"', amount: '$2,499', status: 'completed', date: 'Jun 01, 2026' },
  { id: '#ORD-7840', customer: 'Priya Patel', product: 'iPhone 16 Pro', amount: '$1,199', status: 'processing', date: 'Jun 01, 2026' },
  { id: '#ORD-7839', customer: 'Amit Kumar', product: 'AirPods Max', amount: '$549', status: 'pending', date: 'May 31, 2026' },
  { id: '#ORD-7838', customer: 'Neha Singh', product: 'iPad Air M3', amount: '$799', status: 'completed', date: 'May 31, 2026' },
  { id: '#ORD-7837', customer: 'Vikram Desai', product: 'Apple Watch Ultra', amount: '$899', status: 'cancelled', date: 'May 30, 2026' },
];

/**
 * Dashboard page with stat cards, recent activity, chart placeholder, stats mini cards, and orders table
 */
const Dashboard = () => {
  const cardsRef = useRef(null);
  const sectionsRef = useRef(null);

  /* GSAP entrance animations */
  useEffect(() => {
    /* Stagger stat cards */
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.stat-card');
      staggerCards(cards);
    }

    /* Fade in sections */
    if (sectionsRef.current) {
      const sections = sectionsRef.current.querySelectorAll('.dashboard-section');
      fadeInSections(sections);
    }
  }, []);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back, Dipendra! Here's your overview."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Dashboard' },
        ]}
      />

      {/* Stat Cards */}
      <div className="dashboard-stats-grid" ref={cardsRef}>
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="dashboard-content-grid" ref={sectionsRef}>
        {/* Recent Activity */}
        <div className="dashboard-section">
          <div className="dashboard-section-title">
            Recent Activity
            <span className="view-all">View All</span>
          </div>
          <ul className="activity-list">
            {recentActivity.map((item, index) => (
              <li key={index} className="activity-item">
                <div className={`activity-icon ${item.color}`}>
                  <item.icon />
                </div>
                <div className="activity-content">
                  <div
                    className="activity-text"
                    dangerouslySetInnerHTML={{ __html: item.text }}
                  />
                  <div className="activity-time">{item.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Analytics Chart Placeholder */}
        <div className="dashboard-section">
          <div className="dashboard-section-title">
            Revenue Analytics
            <span className="view-all">This Month</span>
          </div>
          <div className="chart-placeholder">
            <div className="chart-placeholder-content">
              <div className="chart-bars">
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
                <div className="chart-bar"></div>
              </div>
              <div className="chart-placeholder-text" style={{ marginTop: '1rem' }}>
                Revenue trend — integrate your preferred chart library here
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="dashboard-content-grid">
        {/* Statistics Overview */}
        <div className="dashboard-section">
          <div className="dashboard-section-title">Statistics Overview</div>
          <div className="stats-mini-grid">
            <div className="stats-mini-card">
              <div className="stats-mini-value">4,521</div>
              <div className="stats-mini-label">Page Views</div>
            </div>
            <div className="stats-mini-card">
              <div className="stats-mini-value">67%</div>
              <div className="stats-mini-label">Bounce Rate</div>
            </div>
            <div className="stats-mini-card">
              <div className="stats-mini-value">3:42</div>
              <div className="stats-mini-label">Avg. Session</div>
            </div>
            <div className="stats-mini-card">
              <div className="stats-mini-value">$128</div>
              <div className="stats-mini-label">Avg. Order Value</div>
            </div>
          </div>
        </div>

        {/* Another Chart Placeholder */}
        <div className="dashboard-section">
          <div className="dashboard-section-title">
            User Growth
            <span className="view-all">Last 7 Days</span>
          </div>
          <div className="chart-placeholder">
            <div className="chart-placeholder-content">
              <div className="chart-placeholder-icon">
                <MdBarChart />
              </div>
              <div className="chart-placeholder-text">
                User growth chart placeholder
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="dashboard-full-section">
        <div className="dashboard-section">
          <div className="dashboard-section-title">
            Recent Orders
            <span className="view-all">View All Orders</span>
          </div>
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <span style={{ fontWeight: 600, color: 'var(--primary-600)' }}>
                        {order.id}
                      </span>
                    </td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td style={{ fontWeight: 600 }}>{order.amount}</td>
                    <td>
                      <span className={`order-status ${order.status}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td style={{ color: 'var(--gray-500)' }}>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
