/* ============================================
   PageHeader Component — Reusable page title
   ============================================ */

import { Link } from 'react-router-dom';
import './PageHeader.css';

/**
 * Reusable page header with title and breadcrumb
 *
 * @param {object} props
 * @param {string} props.title - Page title
 * @param {string} props.subtitle - Optional subtitle text
 * @param {Array<{label: string, path?: string}>} props.breadcrumbs - Breadcrumb items
 */
const PageHeader = ({ title, subtitle, breadcrumbs = [] }) => {
  return (
    <div className="page-header">
      <div className="page-header-left">
        <h1 className="page-header-title">{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      </div>
      {breadcrumbs.length > 0 && (
        <nav className="page-header-breadcrumb" aria-label="Breadcrumb">
          <ol>
            {breadcrumbs.map((crumb, index) => (
              <li key={index}>
                {crumb.path ? (
                  <Link to={crumb.path}>{crumb.label}</Link>
                ) : (
                  <span className="current">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
};

export default PageHeader;
