import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

export const craneCategories = {
  overhead: {
    label: 'Overhead',
    models: [
      { id: 'OH-101', name: 'Bridge Crane A', site: 'North Yard', status: 'Operational', load: 'Medium', efficiency: '86%', imageUrl: 'https://www.revacranes.com/wp-content/uploads/2024/01/WhatsApp-Image-2018-01-11-at-10.25.35-AM.jpeg', fuelProfile: { tankCapacity: 180, optimumConsumption: 36, actualConsumption: 34.8, operatingPeriods: [{ label: '06:00', duration: 2, load: 42 }, { label: '09:00', duration: 3, load: 68 }, { label: '14:00', duration: 2, load: 55 }, { label: '18:00', duration: 1, load: 28 }] } },
      { id: 'OH-102', name: 'Bridge Crane B', site: 'Bay 4', status: 'Standby', load: 'Low', efficiency: '78%', imageUrl: 'https://www.hnkscrane.com/d/file/products/overheadcrane/singlegirderoverheadcrane/2020-09-27/f562406b73d51fb34d096917c9b1b4c6.webp', fuelProfile: { tankCapacity: 160, optimumConsumption: 31, actualConsumption: 33.4, operatingPeriods: [{ label: '07:00', duration: 2, load: 30 }, { label: '11:00', duration: 2, load: 46 }, { label: '15:00', duration: 1, load: 24 }] } },
      { id: 'OH-103', name: 'Bridge Crane C', site: 'West Bay', status: 'Attention', load: 'High', efficiency: '72%', imageUrl: 'https://www.revacranes.com/wp-content/uploads/2023/11/eot-cranes.jpg', fuelProfile: { tankCapacity: 210, optimumConsumption: 43, actualConsumption: 49.6, operatingPeriods: [{ label: '05:00', duration: 3, load: 72 }, { label: '10:00', duration: 4, load: 88 }, { label: '16:00', duration: 2, load: 78 }] } },
    ],
  },
  mobile: {
    label: 'Mobile',
    models: [
      { id: 'MB-201', name: 'Crawler Crane 1', site: 'Site East', status: 'Operational', load: 'High', efficiency: '81%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqhxvFsthWZcqznBlVEOzdwF799eZ7dNrPPGgNv0_5Pg&s=10', fuelProfile: { tankCapacity: 420, optimumConsumption: 58, actualConsumption: 62.7, operatingPeriods: [{ label: '06:00', duration: 3, load: 64 }, { label: '10:00', duration: 4, load: 82 }, { label: '16:00', duration: 3, load: 76 }] } },
      { id: 'MB-202', name: 'Crawler Crane 2', site: 'Harbor Line', status: 'Standby', load: 'Medium', efficiency: '76%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR85LJuJREXndytRPSUFvRrU24_vMjKAPrYn_-2kYdIug&s=10', fuelProfile: { tankCapacity: 380, optimumConsumption: 54, actualConsumption: 52.1, operatingPeriods: [{ label: '07:00', duration: 2, load: 48 }, { label: '12:00', duration: 3, load: 62 }, { label: '17:00', duration: 2, load: 40 }] } },
      { id: 'MB-203', name: 'Rubber Tire Crane', site: 'South Yard', status: 'Operational', load: 'Low', efficiency: '83%', imageUrl: 'https://www.ace-cranes.com/images/productimage/157563036020191206.jpg', fuelProfile: { tankCapacity: 260, optimumConsumption: 40, actualConsumption: 38.2, operatingPeriods: [{ label: '08:00', duration: 2, load: 34 }, { label: '11:00', duration: 3, load: 51 }, { label: '15:00', duration: 2, load: 44 }] } },
    ],
  },
  tower: {
    label: 'Tower',
    models: [
      { id: 'TB-301', name: 'Tower Crane A', site: 'Tower Block 1', status: 'Operational', load: 'Medium', efficiency: '88%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRokWNqN9aO8OUjZ00ITOArMJi2TD0OWw4bn2SNsF3KmA&s=10', fuelProfile: { tankCapacity: 300, optimumConsumption: 29, actualConsumption: 27.8, operatingPeriods: [{ label: '07:00', duration: 2, load: 38 }, { label: '10:00', duration: 4, load: 59 }, { label: '16:00', duration: 2, load: 47 }] } },
      { id: 'TB-302', name: 'Tower Crane B', site: 'Tower Block 2', status: 'Attention', load: 'High', efficiency: '70%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbznSO3Dohn4x0NO60OTfqFQ3DgI0SeKWk28ISqVXfw&s=10', fuelProfile: { tankCapacity: 320, optimumConsumption: 32, actualConsumption: 38.5, operatingPeriods: [{ label: '06:00', duration: 3, load: 66 }, { label: '11:00', duration: 4, load: 82 }, { label: '17:00', duration: 2, load: 71 }] } },
      { id: 'TB-303', name: 'Tower Crane C', site: 'Tower Block 3', status: 'Standby', load: 'Low', efficiency: '80%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsBqxdM1V9X_45rC_sXBQXGyvNS26fRUFDypsrhuEHyg&s=10', fuelProfile: { tankCapacity: 280, optimumConsumption: 28, actualConsumption: 28.6, operatingPeriods: [{ label: '08:00', duration: 2, load: 31 }, { label: '13:00', duration: 3, load: 45 }, { label: '17:00', duration: 1, load: 25 }] } },
    ],
  },
  jib: {
    label: 'Jib',
    models: [
      { id: 'JB-401', name: 'Jib Crane 1', site: 'Assembly Hall', status: 'Operational', load: 'Medium', efficiency: '84%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjHZRsu59WrqilT4NdTRWcSIWVm2HXy6W4bJPiIQ6C4Q&s=10', fuelProfile: { tankCapacity: 140, optimumConsumption: 22, actualConsumption: 21.4, operatingPeriods: [{ label: '08:00', duration: 2, load: 35 }, { label: '12:00', duration: 3, load: 49 }, { label: '16:00', duration: 2, load: 42 }] } },
      { id: 'JB-402', name: 'Jib Crane 2', site: 'Service Bay', status: 'Operational', load: 'Low', efficiency: '79%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTls7rRZQ2_0RyjAFwuK5HgaL37l8Frr8k2vd6l2RPv7g&s=10', fuelProfile: { tankCapacity: 130, optimumConsumption: 20, actualConsumption: 22.1, operatingPeriods: [{ label: '07:00', duration: 2, load: 24 }, { label: '11:00', duration: 2, load: 39 }, { label: '15:00', duration: 2, load: 31 }] } },
      { id: 'JB-403', name: 'Jib Crane 3', site: 'Storage Yard', status: 'Standby', load: 'High', efficiency: '74%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ-MfTAWO-aKV9EmypAwOcyPllMwsBY4KscLuQrWh3Kw&s=10', fuelProfile: { tankCapacity: 150, optimumConsumption: 24, actualConsumption: 27.3, operatingPeriods: [{ label: '06:00', duration: 2, load: 58 }, { label: '10:00', duration: 3, load: 73 }, { label: '15:00', duration: 2, load: 62 }] } },
    ],
  },
  gantry: {
    label: 'Gantry',
    models: [
      { id: 'GN-501', name: 'Gantry Crane A', site: 'Rail Yard', status: 'Operational', load: 'High', efficiency: '82%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFgy0n1xqRsiY19rQhLGbkejH3VC8SgHckxtRsbzyYxQ&s=10', fuelProfile: { tankCapacity: 460, optimumConsumption: 61, actualConsumption: 59.8, operatingPeriods: [{ label: '05:00', duration: 3, load: 63 }, { label: '10:00', duration: 4, load: 79 }, { label: '16:00', duration: 3, load: 70 }] } },
      { id: 'GN-502', name: 'Gantry Crane B', site: 'Container Port', status: 'Attention', load: 'Medium', efficiency: '73%', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Ef3beVD_9Pq5DoAWLFvOSKiHpVQ4HpzCQbL6pY-hO_mPNqCutK8unltY&s=10', fuelProfile: { tankCapacity: 440, optimumConsumption: 57, actualConsumption: 64.2, operatingPeriods: [{ label: '06:00', duration: 3, load: 55 }, { label: '11:00', duration: 4, load: 74 }, { label: '17:00', duration: 2, load: 67 }] } },
      { id: 'GN-503', name: 'Gantry Crane C', site: 'Cargo Dock', status: 'Operational', load: 'Low', efficiency: '85%', imageUrl: 'https://www.dgcrane.com/wp-content/uploads/mb-Double-Girder-Gantry-Crane.jpg', fuelProfile: { tankCapacity: 450, optimumConsumption: 59, actualConsumption: 57.6, operatingPeriods: [{ label: '07:00', duration: 2, load: 42 }, { label: '10:00', duration: 4, load: 61 }, { label: '15:00', duration: 2, load: 49 }] } },
    ],
  },
};

const categoryOrder = Object.entries(craneCategories).map(([id, value]) => ({ id, label: value.label }));

function CraneModelCard({ model, onImageSelect }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="crane-card">
      {imageFailed ? (
        <div className="crane-card__image crane-card__image--fallback" role="img" aria-label={`${model.name} image unavailable`}>
          Image unavailable
        </div>
      ) : (
        <button
          type="button"
          className="crane-card__image-button"
          onClick={() => onImageSelect(model)}
          aria-label={`Enlarge image of ${model.name}`}
        >
          <img
            className="crane-card__image"
            src={model.imageUrl}
            alt={model.name}
            onError={() => setImageFailed(true)}
          />
        </button>
      )}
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
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    setActiveCategory(params?.category ?? 'overhead');
    setSelectedImage(null);
  }, [params?.category]);

  useEffect(() => {
    if (!selectedImage) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedImage(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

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
            <CraneModelCard key={model.id} model={model} onImageSelect={setSelectedImage} />
          ))}
        </div>
      </section>

      {selectedImage && (
        <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={`${selectedImage.name} enlarged image`} onClick={() => setSelectedImage(null)}>
          <div className="image-lightbox__content" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="image-lightbox__close" onClick={() => setSelectedImage(null)} aria-label="Close enlarged image">
              Close
            </button>
            <img className="image-lightbox__image" src={selectedImage.imageUrl} alt={selectedImage.name} />
            <p className="image-lightbox__caption">{selectedImage.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default LandingPage;
