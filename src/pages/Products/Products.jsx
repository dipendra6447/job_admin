/* Products Page — Stub */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MdListAlt, MdCategory, MdWarehouse } from 'react-icons/md';
import PageHeader from '../../components/Common/PageHeader';
import { fadeInUp } from '../../animations/gsapAnimations';
import '../StubPage.css';

const subPages = {
  '/products/list': { title: 'Product List', icon: MdListAlt, desc: 'Browse and manage all products in your catalog.' },
  '/products/categories': { title: 'Categories', icon: MdCategory, desc: 'Organize products into categories for easy navigation.' },
  '/products/inventory': { title: 'Inventory', icon: MdWarehouse, desc: 'Track stock levels and manage inventory across warehouses.' },
};

const Products = () => {
  const location = useLocation();
  const contentRef = useRef(null);
  const page = subPages[location.pathname] || subPages['/products/list'];

  useEffect(() => {
    if (contentRef.current) {
      fadeInUp(contentRef.current);
    }
  }, [location.pathname]);

  return (
    <div>
      <PageHeader
        title={page.title}
        subtitle="Manage your product catalog."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Products' },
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

export default Products;
