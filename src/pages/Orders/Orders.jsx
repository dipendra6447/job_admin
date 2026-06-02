/* Orders Page — Stub */

import { useEffect, useRef } from 'react';
import { MdShoppingCart } from 'react-icons/md';
import PageHeader from '../../components/Common/PageHeader';
import { fadeInUp } from '../../animations/gsapAnimations';
import '../StubPage.css';

const Orders = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      fadeInUp(contentRef.current);
    }
  }, []);

  return (
    <div>
      <PageHeader
        title="Orders"
        subtitle="Track and manage all customer orders."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Orders' },
        ]}
      />
      <div className="stub-page-content" ref={contentRef}>
        <div className="stub-page-icon"><MdShoppingCart /></div>
        <div className="stub-page-title">Order Management</div>
        <p className="stub-page-description">
          View, process, and track all customer orders. Filter by status, date, and customer.
        </p>
      </div>
    </div>
  );
};

export default Orders;
