/* ============================================
   StatCard Component — Premium Dashboard Card
   ============================================ */

import { useEffect, useRef } from 'react';
import { MdTrendingUp, MdTrendingDown } from 'react-icons/md';
import './StatCard.css';

/**
 * Reusable stat card with icon, value, label, change indicator, and progress bar
 *
 * @param {object} props
 * @param {React.ElementType} props.icon - React Icon component
 * @param {string} props.title - Card label
 * @param {string} props.value - Display value
 * @param {string} props.change - Percentage change (e.g. "+12.5%")
 * @param {boolean} props.positive - Whether the change is positive
 * @param {string} props.color - Color variant: 'blue', 'purple', 'cyan', 'green'
 * @param {number} props.progress - Progress bar percentage (0–100)
 */
const StatCard = ({ icon: Icon, title, value, change, positive = true, color = 'blue', progress = 0 }) => {
  const progressRef = useRef(null);

  /* Animate progress bar on mount */
  useEffect(() => {
    const timer = setTimeout(() => {
      if (progressRef.current) {
        progressRef.current.style.width = `${progress}%`;
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-card-header">
        <div className={`stat-card-icon ${color}`}>
          {Icon && <Icon />}
        </div>
        <span className={`stat-card-change ${positive ? 'positive' : 'negative'}`}>
          {positive ? <MdTrendingUp /> : <MdTrendingDown />}
          {change}
        </span>
      </div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-label">{title}</div>
      {progress > 0 && (
        <div className="stat-card-progress">
          <div
            ref={progressRef}
            className={`stat-card-progress-bar ${color}`}
            style={{ width: 0 }}
          />
        </div>
      )}
    </div>
  );
};

export default StatCard;
