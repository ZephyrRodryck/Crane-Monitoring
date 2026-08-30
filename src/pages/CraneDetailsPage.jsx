import { craneOverview } from '../data/mockData';

const detailItems = [
  ['Crane ID', craneOverview.craneId],
  ['Location', craneOverview.location],
  ['Operating status', craneOverview.status],
  ['Total operating hours', `${craneOverview.totalOperatingHours} hours`],
  ['Current fuel level', `${craneOverview.fuelLevel}%`],
  ['Current energy usage', `${craneOverview.energyUsage} kWh`],
];

function CraneDetailsPage() {
  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">Equipment</p>
          <h1>Crane details</h1>
        </div>
      </div>

      <section className="panel">
        <div className="panel__header">
          <h2>Basic information</h2>
          <span>Static record</span>
        </div>
        <div className="details-grid">
          {detailItems.map(([label, value]) => (
            <div key={label} className="detail-item">
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default CraneDetailsPage;
