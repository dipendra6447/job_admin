/* Analytics Page — Stub */

import { useEffect, useRef } from 'react';
import { MdAnalytics } from 'react-icons/md';
import PageHeader from '../../components/Common/PageHeader';
import { fadeInUp } from '../../animations/gsapAnimations';
import '../StubPage.css';

const Analytics = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      fadeInUp(contentRef.current);
    }
  }, []);

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="View detailed analytics and insights."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Analytics' },
        ]}
      />
      <div className="stub-page-content" ref={contentRef}>
        <div className="stub-page-icon"><MdAnalytics /></div>
        <div className="stub-page-title">Analytics Dashboard</div>
        <p className="stub-page-description">
          Detailed analytics charts and insights will be displayed here. Integrate your preferred charting library to visualize data.
        </p>
      </div>
    </div>
  );
};

export default Analytics;
