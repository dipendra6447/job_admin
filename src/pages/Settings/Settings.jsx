/* Settings Page — Stub */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MdPerson, MdSecurity, MdNotifications, MdSettings } from 'react-icons/md';
import PageHeader from '../../components/Common/PageHeader';
import { fadeInUp } from '../../animations/gsapAnimations';
import '../StubPage.css';

const subPages = {
  '/settings': { title: 'General Settings', icon: MdSettings, desc: 'Configure general application settings and preferences.' },
  '/settings/profile': { title: 'Profile', icon: MdPerson, desc: 'Manage your personal profile information and avatar.' },
  '/settings/security': { title: 'Security', icon: MdSecurity, desc: 'Update your password, enable 2FA, and manage sessions.' },
  '/settings/notifications': { title: 'Notifications', icon: MdNotifications, desc: 'Configure email, push, and in-app notification preferences.' },
};

const Settings = () => {
  const location = useLocation();
  const contentRef = useRef(null);
  const page = subPages[location.pathname] || subPages['/settings'];

  useEffect(() => {
    if (contentRef.current) {
      fadeInUp(contentRef.current);
    }
  }, [location.pathname]);

  return (
    <div>
      <PageHeader
        title={page.title}
        subtitle="Manage your account settings."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Settings' },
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

export default Settings;
