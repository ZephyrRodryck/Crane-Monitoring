function StatCard({ title, value, detail, tone = 'neutral' }) {
  return (
    <div className="stat-card">
      <div className="stat-card__header">
        <span className="stat-card__title">{title}</span>
        <span className={`status-dot status-dot--${tone}`} aria-hidden="true" />
      </div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__detail">{detail}</div>
    </div>
  );
}

export default StatCard;
