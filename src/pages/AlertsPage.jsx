import { alertsList } from '../data/mockData';

function AlertsPage() {
  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">Alerts</p>
          <h1>Alert log</h1>
        </div>
      </div>

      <section className="panel">
        <div className="panel__header">
          <h2>Current list</h2>
          <span>Open and resolved</span>
        </div>
        <div className="alerts-page-list">
          {alertsList.map((alert) => (
            <div key={alert.id} className="alert-card">
              <div className="alert-card__header">
                <span className={`alert-badge alert-badge--${alert.level}`}>{alert.level}</span>
                <span className="alert-card__time">{alert.timestamp}</span>
              </div>
              <h3>{alert.title}</h3>
              <p>{alert.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AlertsPage;
