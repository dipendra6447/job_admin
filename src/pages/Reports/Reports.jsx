/* Reports Page — Stub */

import { useEffect, useRef } from 'react';
import { MdBarChart } from 'react-icons/md';
import PageHeader from '../../components/Common/PageHeader';
import { fadeInUp } from '../../animations/gsapAnimations';
import '../StubPage.css';

const Reports = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      fadeInUp(contentRef.current);
    }
  }, []);

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Generate and view business reports."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Reports' },
        ]}
      />
      <div className="stub-page-content" ref={contentRef}>
        <div className="stub-page-icon"><MdBarChart /></div>
        <div className="stub-page-title">Reports Center</div>
        <p className="stub-page-description">
          Generate comprehensive sales, user, and performance reports with exportable data.
        </p>
      </div>
    </div>
  );
};

export default Reports;
