import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { craneCategories } from './LandingPage';

function NavPill({ onClick }) {
  return (
    <button type="button" className="crane-nav-pill" onClick={onClick} aria-label="Back to crane categories">
      <span className="crane-nav-pill__icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="crane-nav-pill__text">Crane Categories</span>
    </button>
  );
}

function CraneModelDetailPage() {
  const navigate = useNavigate();
  const { category, modelId } = useParams();

  const categoryData = craneCategories[category];
  const model = useMemo(
    () => categoryData?.models.find((entry) => entry.id === modelId) ?? null,
    [categoryData, modelId],
  );

  if (!categoryData || !model) {
    return (
      <div className="page-content">
        <div className="panel">
          <h1>Crane not found</h1>
          <p className="landing-hero__text">The selected crane model could not be found.</p>
          <button className="primary-button" type="button" onClick={() => navigate('/') }>
            Return to crane navigation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="landing-category__header">
        <div>
          <p className="eyebrow">Crane base page</p>
          <h1>{model.name}</h1>
        </div>
        <NavPill onClick={() => navigate(`/cranes/${category}`)} />
      </div>

      <section className="panel detail-panel">
        <div className="detail-panel__summary">
          <div>
            <p className="crane-card__id">{model.id}</p>
            <h2>{categoryData.label}</h2>
          </div>
          <span className={`status-badge status-badge--${model.status.toLowerCase().replace(/\s+/g, '-')}`}>
            {model.status}
          </span>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <span>Site</span>
            <strong>{model.site}</strong>
          </div>
          <div className="detail-item">
            <span>Load</span>
            <strong>{model.load}</strong>
          </div>
          <div className="detail-item">
            <span>Efficiency</span>
            <strong>{model.efficiency}</strong>
          </div>
          <div className="detail-item">
            <span>Category</span>
            <strong>{categoryData.label}</strong>
          </div>
        </div>

        <div className="detail-panel__meter">
          <div className="mini-meter">
            <span>Utilization</span>
            <div className="mini-meter__track">
              <div className="mini-meter__fill" style={{ width: model.efficiency }} />
            </div>
          </div>
        </div>

        <div className="detail-panel__actions">
          {/* Navigation handled by the top nav pill */}
        </div>
      </section>
    </div>
  );
}

export default CraneModelDetailPage;
