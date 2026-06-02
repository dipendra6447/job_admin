/* Users Page — Stub */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MdPeople, MdPersonAdd, MdAdminPanelSettings } from 'react-icons/md';
import PageHeader from '../../components/Common/PageHeader';
import { fadeInUp } from '../../animations/gsapAnimations';
import '../StubPage.css';

const subPages = {
  '/users/all': { title: 'All Users', icon: MdPeople, desc: 'View and manage all registered users in the system.' },
  '/users/add': { title: 'Add User', icon: MdPersonAdd, desc: 'Create a new user account with role assignment.' },
  '/users/roles': { title: 'User Roles', icon: MdAdminPanelSettings, desc: 'Configure and manage user roles and permissions.' },
};

const Users = () => {
  const location = useLocation();
  const contentRef = useRef(null);
  const page = subPages[location.pathname] || subPages['/users/all'];

  useEffect(() => {
    if (contentRef.current) {
      fadeInUp(contentRef.current);
    }
  }, [location.pathname]);

  return (
    <div>
      <PageHeader
        title={page.title}
        subtitle="Manage your user base effectively."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Users' },
          { label: page.title },
        ]}
      />
      <div className="stub-page-content" ref={contentRef}>
        <div className="stub-page-icon"><page.icon /></div>
        <div className="stub-page-title">{page.title}</div>
        <p className="stub-page-description">{page.desc}</p>
      </div>
    </div>
  );
};

export default Users;
