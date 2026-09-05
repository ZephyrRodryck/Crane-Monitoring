import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { energyHistory } from '../data/mockData';
import { craneCategories } from './LandingPage';

function getCrane(searchParams) {
  const craneId = searchParams.get('crane');
  return Object.values(craneCategories)
    .flatMap((category) => category.models)
    .find((model) => model.id === craneId) ?? craneCategories.overhead.models[0];
}

function createEnergyProfile(crane) {
  const seed = Number.parseInt(crane.id.replace(/\D/g, ''), 10);
  const basePower = Math.round(crane.fuelProfile.actualConsumption * 1.75 + seed % 13);
  const loadBase = { Low: 32, Medium: 54, High: 72 }[crane.load] ?? 50;
  const hours = Array.from({ length: 24 }, (_, hour) => {
    const activePeriod = crane.fuelProfile.operatingPeriods.find((period) => {
      const start = Number.parseInt(period.label.split(':')[0], 10);
      return hour >= start && hour < start + period.duration;
    });
    const load = activePeriod?.load ?? Math.max(8, loadBase - ((hour + seed) % 4) * 6);
    const spike = hour === (seed % 9) + 8 ? 1.18 : hour === (seed % 7) + 15 ? 0.82 : 1;
    const power = Number((basePower * (0.62 + load / 100 * 0.72) * spike).toFixed(1));
    return {
      hour,
      time: `${String(hour).padStart(2, '0')}:00`,
      power,
      load,
      operating: activePeriod ? power : 0,
      idleEnergy: activePeriod ? 0 : power,
    };
  });
  const operating = hours.filter((entry) => entry.operating);
  const totalEnergy = Math.round(hours.reduce((sum, entry) => sum + entry.power, 0) / 6.2);
  const operatingEnergy = Math.round(operating.reduce((sum, entry) => sum + entry.power, 0) / 6.2);
  const idleEnergy = Math.max(1, totalEnergy - operatingEnergy);
  const weeklyHistory = energyHistory.map((entry, index) => ({
    ...entry,
    value: Number((entry.value * (totalEnergy / 126) * (0.94 + ((seed + index * 2) % 9) / 100)).toFixed(1)),
  }));

  return {
    hours,
    weeklyHistory,
    totalEnergy,
    operatingEnergy,
    idleEnergy,
    currentPower: hours[hours.length - 1].power,
    peakPower: Math.max(...hours.map((entry) => entry.power)),
    averagePower: Number((hours.reduce((sum, entry) => sum + entry.power, 0) / hours.length).toFixed(1)),
    currentLoad: hours[hours.length - 1].load,
  };
}

function ChartModal({ title, note, children, onClose }) {
  return (
    <div className="chart-detail-modal" role="dialog" aria-modal="true" aria-label={`${title} details`} onClick={onClose}>
      <div className="chart-detail-modal__content" onClick={(event) => event.stopPropagation()}>
        <div className="chart-detail-modal__header">
          <h2>{title}</h2>
          <button type="button" className="image-lightbox__close" onClick={onClose} aria-label="Close chart details">
            <X size={18} />
          </button>
        </div>
        <div className="chart-detail-modal__chart">{children}</div>
        <p className="chart-detail-modal__note">{note}</p>
      </div>
    </div>
  );
}

function EnergyUsagePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedChart, setSelectedChart] = useState(null);
  const [isSmallViewport, setIsSmallViewport] = useState(() => window.matchMedia('(max-width: 900px)').matches);
  const activeTab = searchParams.get('tab') === 'power' ? 'power' : 'energy';
  const crane = useMemo(() => getCrane(searchParams), [searchParams]);
  const profile = useMemo(() => createEnergyProfile(crane), [crane]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const updateViewport = (event) => setIsSmallViewport(event.matches);
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    if (!selectedChart) return undefined;
    const closeOnEscape = (event) => event.key === 'Escape' && setSelectedChart(null);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedChart]);

  const chartProps = { margin: { top: 8, right: 10, bottom: 4, left: 0 } };
  const chart = (type) => {
    if (type === 'power-time') {
      return <LineChart data={profile.hours} {...chartProps}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="time" interval={2} tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip /><Line type="monotone" dataKey="power" stroke="#b7662b" strokeWidth={2} dot={{ r: 2 }} /></LineChart>;
    }
    if (type === 'power-load') {
      return <ScatterChart {...chartProps}><CartesianGrid stroke="#dfe3e8" /><XAxis type="number" dataKey="load" name="Load" unit="%" tick={{ fontSize: 10 }} /><YAxis type="number" dataKey="power" name="Power" unit=" kW" tick={{ fontSize: 10 }} /><Tooltip cursor={{ strokeDasharray: '3 3' }} /><Scatter data={profile.hours} fill="#38598b" /></ScatterChart>;
    }
    if (type === 'energy-time') {
      return <LineChart data={profile.hours} {...chartProps}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="time" interval={2} tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip /><Line type="monotone" dataKey="power" name="Energy trend" stroke="#38598b" strokeWidth={2} dot={{ r: 2 }} /></LineChart>;
    }
    if (type === 'operating-idle') {
      return <BarChart data={profile.hours} {...chartProps}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="time" interval={3} tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip /><Bar dataKey="operating" stackId="energy" name="Operating energy" fill="#38598b" /><Bar dataKey="idleEnergy" stackId="energy" name="Idle energy" fill="#b9c9d9" /></BarChart>;
    }
    if (type === 'expected-actual') {
      return <BarChart data={profile.hours.map((entry) => ({ ...entry, expected: Number((entry.power * 0.94).toFixed(1)), actual: entry.power }))} {...chartProps}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="time" interval={3} tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip /><Bar dataKey="expected" fill="#8aa8c4" /><Bar dataKey="actual" fill="#b7662b" /></BarChart>;
    }
    return <BarChart data={profile.weeklyHistory} {...chartProps}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="label" interval={0} tick={{ fontSize: 10 }} /><YAxis tick={{ fontSize: 10 }} /><Tooltip /><Bar dataKey="value" fill="#4a5d75" radius={[4, 4, 0, 0]} /></BarChart>;
  };

  const chartPanel = (type, title, note, subtitle = crane.name) => (
    <section className={`panel panel--chart energy-chart-panel ${isSmallViewport ? 'energy-chart-panel--interactive' : ''}`} onClick={() => isSmallViewport && setSelectedChart({ type, title, note })}>
      <div className="panel__header"><h2>{title}</h2><span>{subtitle}</span></div>
      <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%">{chart(type)}</ResponsiveContainer></div>
    </section>
  );

  const card = (title, value, detail) => <div className="stat-card"><div className="stat-card__header"><span className="stat-card__title">{title}</span></div><div className="stat-card__value">{value}</div><div className="stat-card__detail">{detail}</div></div>;

  return (
    <div className="page-content">
      <div className="page-header"><div><p className="eyebrow">Energy</p><h1>{crane.name} energy usage</h1></div></div>
      <div className="energy-tabs" role="tablist" aria-label="Energy usage views">
        <button type="button" className={`tab-button ${activeTab === 'energy' ? 'tab-button--active' : ''}`} onClick={() => setSearchParams({ tab: 'energy', ...(searchParams.get('crane') ? { crane: searchParams.get('crane') } : {}) })}>Energy Consumption</button>
        <button type="button" className={`tab-button ${activeTab === 'power' ? 'tab-button--active' : ''}`} onClick={() => setSearchParams({ tab: 'power', ...(searchParams.get('crane') ? { crane: searchParams.get('crane') } : {}) })}>Power Consumption</button>
      </div>
      {activeTab === 'power' ? (
        <>
          <div className="stats-grid energy-stats-grid">{card('Current Power', `${profile.currentPower} kW`, 'Live reading')}{card('Peak Power', `${profile.peakPower} kW`, 'Today')}{card('Average Power', `${profile.averagePower} kW`, '24-hour average')}{card('Current Load', `${profile.currentLoad}%`, 'Live load')}</div>
          <div className="energy-chart-grid">{chartPanel('power-time', 'Power Consumption vs. Time', 'Hourly power data with operating spikes and idle drops.')}{chartPanel('power-load', 'Power vs. Load', 'Higher loads generally require more power, with realistic variation.')}</div>
        </>
      ) : (
        <>
          <div className="stats-grid energy-stats-grid">{card('Total Energy Consumed', `${profile.totalEnergy} kWh`, 'Current cycle')}{card('Energy per Operating Hours', `${(profile.operatingEnergy / 8).toFixed(1)} kWh/h`, 'Operating average')}{card('Operating Energy', `${profile.operatingEnergy} kWh`, 'Active periods')}{card('Idle Energy', `${profile.idleEnergy} kWh`, 'Idle periods')}</div>
          <div className="energy-chart-grid">{chartPanel('energy-usage', 'Historical energy usage', 'Seven-day energy history for this crane.', 'Last 7 days')}{chartPanel('operating-idle', 'Operating vs. Idle Energy', 'Stacked comparison of active and idle usage.')}{chartPanel('expected-actual', 'Expected vs. Actual Energy', 'Expected baseline compared with measured usage.')}{chartPanel('energy-usage', 'Historical energy usage', 'Seven-day energy history for this crane.', 'Last 7 days')}</div>
        </>
      )}
      {selectedChart && <ChartModal title={selectedChart.title} note={selectedChart.note} onClose={() => setSelectedChart(null)}><ResponsiveContainer width="100%" height="100%">{chart(selectedChart.type)}</ResponsiveContainer></ChartModal>}
    </div>
  );
}

export default EnergyUsagePage;
