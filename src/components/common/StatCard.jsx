import DynamicIcon from './DynamicIcon';

export default function StatCard({
  label,
  value,
  change,
  changeType = 'positive',
  subtext,
  iconName = 'Activity',
  accent = 'blue',
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-label">{label}</span>
        <div className={`stat-card-icon-wrap ${accent}`}>
          <DynamicIcon name={iconName} size={18} />
        </div>
      </div>

      <div className="stat-card-value">{value}</div>

      <div className="stat-card-bottom">
        {change && (
          <span className={`stat-trend-badge stat-trend-${changeType}`}>
            {changeType === 'positive' && '+'}
            {change}
          </span>
        )}
        {subtext && <span className="stat-card-subtext">{subtext}</span>}
      </div>
    </div>
  );
}
