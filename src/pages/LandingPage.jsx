import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

export const craneCategories = {
  overhead: {
    label: 'Overhead',
    models: [
      { id: 'OH-101', name: 'Bridge Crane A', site: 'North Yard', status: 'Operational', load: 'Medium', efficiency: '86%' },
      { id: 'OH-102', name: 'Bridge Crane B', site: 'Bay 4', status: 'Standby', load: 'Low', efficiency: '78%' },
      { id: 'OH-103', name: 'Bridge Crane C', site: 'West Bay', status: 'Attention', load: 'High', efficiency: '72%' },
    ],
  },
  mobile: {
    label: 'Mobile',
    models: [
      { id: 'MB-201', name: 'Crawler Crane 1', site: 'Site East', status: 'Operational', load: 'High', efficiency: '81%' },
      { id: 'MB-202', name: 'Crawler Crane 2', site: 'Harbor Line', status: 'Standby', load: 'Medium', efficiency: '76%' },
      { id: 'MB-203', name: 'Rubber Tire Crane', site: 'South Yard', status: 'Operational', load: 'Low', efficiency: '83%' },
    ],
  },
  tower: {
    label: 'Tower',
    models: [
      { id: 'TB-301', name: 'Tower Crane A', site: 'Tower Block 1', status: 'Operational', load: 'Medium', efficiency: '88%' },
      { id: 'TB-302', name: 'Tower Crane B', site: 'Tower Block 2', status: 'Attention', load: 'High', efficiency: '70%' },
      { id: 'TB-303', name: 'Tower Crane C', site: 'Tower Block 3', status: 'Standby', load: 'Low', efficiency: '80%' },
    ],
  },
  jib: {
    label: 'Jib',
    models: [
      { id: 'JB-401', name: 'Jib Crane 1', site: 'Assembly Hall', status: 'Operational', load: 'Medium', efficiency: '84%' },
      { id: 'JB-402', name: 'Jib Crane 2', site: 'Service Bay', status: 'Operational', load: 'Low', efficiency: '79%' },
      { id: 'JB-403', name: 'Jib Crane 3', site: 'Storage Yard', status: 'Standby', load: 'High', efficiency: '74%' },
    ],
  },
  gantry: {
    label: 'Gantry',
    models: [
      { id: 'GN-501', name: 'Gantry Crane A', site: 'Rail Yard', status: 'Operational', load: 'High', efficiency: '82%' },
      { id: 'GN-502', name: 'Gantry Crane B', site: 'Container Port', status: 'Attention', load: 'Medium', efficiency: '73%' },
      { id: 'GN-503', name: 'Gantry Crane C', site: 'Cargo Dock', status: 'Operational', load: 'Low', efficiency: '85%' },
    ],
  },
};

const categoryOrder = Object.entries(craneCategories).map(([id, value]) => ({ id, label: value.label }));

function CraneModelCard({ categoryId, model }) {
  return (
    <article className="crane-card">
      <div className="crane-card__header">
        <div>
          <p className="crane-card__id">{model.id}</p>
          <h3>{model.name}</h3>
        </div>
        <span className={`status-badge status-badge--${model.status.toLowerCase().replace(/\s+/g, '-')}`}>
          {model.status}
        </span>
      </div>

      <div className="crane-card__meta">
        <div>
          <span>Site</span>
          <strong>{model.site}</strong>
        </div>
        <div>
          <span>Load</span>
          <strong>{model.load}</strong>
        </div>
        <div>
          <span>Efficiency</span>
          <strong>{model.efficiency}</strong>
        </div>
      </div>

      <div className="crane-card__details">
        <div className="mini-meter">
          <span>Utilization</span>
          <div className="mini-meter__track">
            <div className="mini-meter__fill" style={{ width: model.efficiency }} />
          </div>
        </div>
      </div>

      <div className="crane-card__actions">
        <Link
          to={{ pathname: '/dashboard', search: `?crane=${encodeURIComponent(model.id)}` }}
          className="card-link"
        >
          Open dashboard
        </Link>
      </div>
    </article>
  );
}

function LandingPage() {
  const navigate = useNavigate();
  const params = useParams();
  const initialCategory = params?.category ?? 'overhead';
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  useEffect(() => {
    setActiveCategory(params?.category ?? 'overhead');
  }, [params?.category]);

  const activeData = useMemo(() => craneCategories[activeCategory] ?? craneCategories.overhead, [activeCategory]);

  const handleCategoryChange = (nextCategory) => {
    setActiveCategory(nextCategory);
    navigate(`/cranes/${nextCategory}`);
  };

  return (
    <div className="landing-page">
      <section className="landing-hero panel">
        <div className="landing-hero__content">
          <p className="eyebrow">Crane fleet</p>
          <h1>Monitor crane performance by category</h1>
          <p className="landing-hero__text">
            Review active equipment across the major crane classes and move quickly to the operational dashboard when needed.
          </p>
        </div>

        <div className="landing-hero__summary">
          <div className="summary-stat">
            <span>Fleet</span>
            <strong>15 Units</strong>
          </div>
          <div className="summary-stat">
            <span>Active</span>
            <strong>11 Online</strong>
          </div>
          <div className="summary-stat">
            <span>Load</span>
            <strong>78%</strong>
          </div>
        </div>
      </section>

      <section className="landing-tabs panel" aria-label="Crane categories">
        <div className="landing-tabs__list" role="tablist" aria-label="Crane categories">
          {categoryOrder.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              aria-controls={`panel-${category.id}`}
              id={`tab-${category.id}`}
              className={`tab-button ${activeCategory === category.id ? 'tab-button--active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </section>

      <section
        id={`panel-${activeCategory}`}
        className="landing-category panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeCategory}`}
      >
        <div className="landing-category__header">
          <div>
            <p className="eyebrow">Category</p>
            <h2>{activeData.label}</h2>
          </div>
          <span>{activeData.models.length} models</span>
        </div>

        <div className="landing-grid" aria-label={`${activeData.label} cranes`}>
          {activeData.models.map((model) => (
            <CraneModelCard key={model.id} categoryId={activeCategory} model={model} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
