import {
  Bar,
  BarChart,
  CartesianGrid,
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { craneOverview, energyHistory, fuelHistory, recentAlerts } from '../data/mockData';
import { craneCategories } from './LandingPage';

function DashboardPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedCraneId = searchParams.get('crane');

  const selectedCrane = useMemo(() => {
    if (!selectedCraneId) return null;

    for (const category of Object.values(craneCategories)) {
      const match = category.models.find((model) => model.id === selectedCraneId);
      if (match) return match;
    }

    return null;
  }, [selectedCraneId]);

  const dashboardData = selectedCrane
    ? {
        craneId: selectedCrane.id,
        location: selectedCrane.site,
        status: selectedCrane.status,
        totalOperatingHours: 120 + (Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10) % 18),
        fuelLevel: 58 + (Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10) % 22),
        fuelConsumption: 32 + (Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10) % 18),
        energyUsage: 14 + (Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10) % 12),
        currentLoad: selectedCrane.load,
        lastUpdated: 'Live',
      }
    : craneOverview;

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>{selectedCrane ? `${selectedCrane.name} operating status` : 'Crane operating status'}</h1>
        </div>

        <div className="page-header__actions">
          <button
            type="button"
            className="category-back-button"
            onClick={() => navigate('/cranes/overhead')}
            aria-label="Back to crane categories"
          >
            <span className="category-back-button__icon" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
            <span className="category-back-button__label">Crane Categories</span>
          </button>

          <div className="status-widget">
            <span className="status-widget__label">Current status</span>
            <strong>{dashboardData.status}</strong>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Fuel Consumption" value={`${dashboardData.fuelConsumption} L/h`} detail="Current rate" tone="warning" />
        <StatCard title="Energy Usage" value={`${dashboardData.energyUsage} kWh`} detail="Live draw" tone="neutral" />
        <StatCard title="Operating Hours" value={`${dashboardData.totalOperatingHours} hrs`} detail="Total run time" tone="good" />
        <StatCard title="Crane Status" value={dashboardData.status} detail={`Location: ${dashboardData.location}`} tone="good" />
      </div>

      <div className="content-grid dashboard-visual-grid">
        <button type="button" className="panel panel--chart dashboard-history-card" onClick={() => navigate('/energy-usage?tab=energy')}>
          <div className="panel__header">
            <h2>Historical energy usage</h2>
            <span>Last 7 days</span>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={energyHistory}>
                <CartesianGrid stroke="#dfe3e8" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#4a5d75" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </button>
        <button type="button" className="panel panel--chart dashboard-history-card" onClick={() => navigate('/fuel-usage')}>
          <div className="panel__header">
            <h2>Historical fuel usage</h2>
            <span>View details</span>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fuelHistory}>
                <defs>
                  <linearGradient id="dashboardFuelFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#d68154" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#d68154" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#dfe3e8" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#b7662b" fill="url(#dashboardFuelFill)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </button>
      </div>

      <div className="content-grid sidebar-grid">
        <section className="panel">
          <div className="panel__header">
            <h2>Recent alerts</h2>
            <span>Last 24h</span>
          </div>
          <div className="alert-list">
            {recentAlerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="alert-item">
                <span className={`alert-badge alert-badge--${alert.level}`}>{alert.level}</span>
                <div className="alert-item__content">
                  <strong>{alert.title}</strong>
                  <p>{alert.description}</p>
                </div>
                <span className="alert-item__time">{alert.timestamp}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel__header">
            <h2>Current equipment status</h2>
            <span>Live</span>
          </div>
          <div className="equipment-status">
            <div className="equipment-status__row">
              <span>Crane ID</span>
              <strong>{dashboardData.craneId}</strong>
            </div>
            <div className="equipment-status__row">
              <span>Location</span>
              <strong>{dashboardData.location}</strong>
            </div>
            <div className="equipment-status__row">
              <span>Load level</span>
              <strong>{dashboardData.currentLoad}</strong>
            </div>
            <div className="equipment-status__row">
              <span>Fuel level</span>
              <strong>{dashboardData.fuelLevel}%</strong>
            </div>
            <div className="equipment-status__row">
              <span>Last update</span>
              <strong>{dashboardData.lastUpdated}</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
