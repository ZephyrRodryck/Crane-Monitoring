import { Area, AreaChart, Bar, CartesianGrid, ComposedChart, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { craneOverview, fuelDailyBreakdown, fuelHistory } from '../data/mockData';
import { craneCategories } from './LandingPage';

function FuelChartModal({ title, note, type, fuelHistoryData, actualData, operatingData, onClose }) {
  const chart = type === 'history' ? (
    <AreaChart data={fuelHistoryData}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="label" interval={0} /><YAxis /><Tooltip /><Area type="monotone" dataKey="value" stroke="#b7662b" fill="#d68154" fillOpacity={0.2} /></AreaChart>
  ) : type === 'actual' ? (
    <LineChart data={actualData}><CartesianGrid stroke="#dfe3e8" vertical={false} /><XAxis dataKey="label" interval={0} /><YAxis /><Tooltip /><Legend /><Line type="monotone" dataKey="actual" name="Actual Fuel Usage" stroke="#b7662b" /><Line type="monotone" dataKey="optimum" name="Optimum Fuel Usage" stroke="#38598b" /></LineChart>
  ) : (
    <ComposedChart data={operatingData}><CartesianGrid stroke="#dfe3e8" /><XAxis dataKey="time" interval={1} /><YAxis yAxisId="fuel" /><YAxis yAxisId="load" orientation="right" /><Tooltip /><Legend /><Bar yAxisId="fuel" dataKey="fuelConsumption" name="Fuel (in L)" fill="#b7662b" /><Line yAxisId="load" dataKey="loadKg" name="Load (KG)" stroke="#38598b" /></ComposedChart>
  );

  return (
    <div className="chart-detail-modal" role="dialog" aria-modal="true" aria-label={`${title} details`} onClick={onClose}>
      <div className="chart-detail-modal__content" onClick={(event) => event.stopPropagation()}>
        <div className="chart-detail-modal__header"><h2>{title}</h2><button type="button" className="image-lightbox__close" onClick={onClose} aria-label="Close chart details"><X size={18} /></button></div>
        <div className="chart-detail-modal__chart"><ResponsiveContainer width="100%" height="100%">{chart}</ResponsiveContainer></div>
        <p className="chart-detail-modal__note">{note}</p>
      </div>
    </div>
  );
}

function FuelUsagePage() {
  const getPreviousDay = () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return date.toLocaleDateString(undefined, { weekday: 'long' });
  };
  const [currentDay, setCurrentDay] = useState(getPreviousDay);
  const [searchParams] = useSearchParams();
  const [selectedChart, setSelectedChart] = useState(null);
  const [isSmallViewport, setIsSmallViewport] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  ));

  useEffect(() => {
    const updateCurrentDay = () => {
      setCurrentDay(getPreviousDay());
    };
    const dayRefreshInterval = window.setInterval(updateCurrentDay, 60 * 1000);

    return () => window.clearInterval(dayRefreshInterval);
  }, []);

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

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const updateViewport = (event) => setIsSmallViewport(event.matches);

    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  const selectedCrane = useMemo(() => Object.values(craneCategories)
    .flatMap((category) => category.models)
    .find((model) => model.id === searchParams.get('crane')), [searchParams]);
  const fuelData = selectedCrane?.fuelProfile ?? craneOverview.fuelProfile;
  const fuelHistoryData = useMemo(() => {
    const seed = selectedCrane
      ? Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10)
      : 1;
    const scale = fuelData.actualConsumption / craneOverview.fuelProfile.actualConsumption;

    return fuelHistory.map((entry, index) => ({
      ...entry,
      value: Number((entry.value * scale * (0.94 + ((seed + index * 3) % 9) / 100)).toFixed(1)),
    }));
  }, [fuelData, selectedCrane]);
  const fuelDailyData = useMemo(() => {
    const seed = selectedCrane
      ? Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10)
      : 1;
    const scale = fuelData.actualConsumption / craneOverview.fuelProfile.actualConsumption;

    return fuelDailyBreakdown.map((entry, index) => ({
      ...entry,
      totalFuel: Math.round(entry.totalFuel * scale * (0.95 + ((seed + index) % 8) / 100)),
      avgRate: Number((entry.avgRate * scale * (0.96 + ((seed + index * 2) % 7) / 100)).toFixed(1)),
    }));
  }, [fuelData, selectedCrane]);
  const currentFuelLevel = selectedCrane
    ? 58 + (Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10) % 22)
    : craneOverview.fuelLevel;
  const operatingLoadData = useMemo(() => {
    const modelSeed = selectedCrane
      ? Number.parseInt(selectedCrane.id.replace(/\D/g, ''), 10)
      : 1;
    const maxLoadKg = Math.round(fuelData.tankCapacity * (17 + modelSeed % 9));
    const periods = fuelData.operatingPeriods.map((period) => ({
      ...period,
      startHour: Number.parseInt(period.label.split(':')[0], 10),
    }));

    return Array.from({ length: 24 }, (_, hour) => {
      const activePeriods = periods.filter((period) => (
        hour >= period.startHour && hour < period.startHour + period.duration
      ));
      const activePeriod = activePeriods[activePeriods.length - 1];
      const loadPercent = activePeriod?.load ?? 0;
      const weatherFactor = 0.94 + ((hour * 7 + modelSeed) % 11) / 100;

      return {
        hour,
        chartHour: hour === 23 ? 24 : hour,
        time: `${String(hour).padStart(2, '0')}:00`,
        loadKg: Math.round(maxLoadKg * loadPercent / 100),
        fuelConsumption: activePeriod
          ? Number((fuelData.optimumConsumption * (0.68 + loadPercent / 100 * 0.58) * weatherFactor).toFixed(1))
          : 0.1,
      };
    });
  }, [fuelData, selectedCrane]);
  const actualConsumptionHistory = [6, 9, 12, 14, 17, 20, 24].map((hour, index) => ({
    hour,
    label: `${String(hour).padStart(2, '0')}:00`,
    actual: Number((fuelData.actualConsumption * [0.88, 0.97, 1.04, 1.16, 1.08, 0.94, 0.9][index]).toFixed(1)),
    optimum: Number((fuelData.optimumConsumption * [0.92, 0.96, 1, 1.01, 0.98, 0.94, 0.92][index]).toFixed(1)),
  }));
  const totalWeekly = fuelDailyData.reduce((sum, item) => sum + item.totalFuel, 0);
  const averageDaily = Math.round(totalWeekly / fuelDailyData.length);

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">Fuel</p>
          <h1>{selectedCrane ? `${selectedCrane.name} fuel usage` : 'Fuel usage'}</h1>
        </div>
      </div>

      <div className="stats-grid fuel-stats-grid">
        <section className="stat-card fuel-level-card">
          <div className="stat-card__header"><span className="stat-card__title">Current fuel level</span></div>
          <div className="fuel-tank" role="img" aria-label={`${currentFuelLevel}% fuel remaining`}>
            <div className="fuel-tank__fill" style={{ height: `${currentFuelLevel}%` }} />
          </div>
          <strong className="stat-card__value">{currentFuelLevel}%</strong>
          <span className="stat-card__detail">{fuelData.tankCapacity} L tank capacity</span>
        </section>
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Current rate</span>
          </div>
          <div className="stat-card__value">{fuelData.actualConsumption} L/h</div>
          <div className="stat-card__detail">Actual consumption</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Daily use</span>
          </div>
          <div className="stat-card__value">{averageDaily} L</div>
          <div className="stat-card__detail">Average per day</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Weekly total</span>
          </div>
          <div className="stat-card__value">{totalWeekly} L</div>
          <div className="stat-card__detail">Past 7 days</div>
        </div>
      </div>

      <div className="fuel-visualization-grid">
      <section className={`panel panel--chart ${isSmallViewport ? 'energy-chart-panel--interactive' : ''}`} onClick={() => isSmallViewport && setSelectedChart({ type: 'history', title: 'Historical fuel use', note: 'Seven-day fuel history with every day retained.' })}>
        <div className="panel__header">
          <h2>Historical fuel use</h2>
          <span>7-day trend</span>
        </div>
        <div className="chart-wrap chart-wrap--large">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fuelHistoryData} margin={{ top: 8, right: 8, bottom: 4, left: 0 }}>
              <defs>
                <linearGradient id="fuelUsageFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#d68154" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#d68154" stopOpacity={0.06} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#dfe3e8" vertical={false} />
              <XAxis dataKey="label" interval={0} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#b7662b" fill="url(#fuelUsageFill)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
       </section>

       <section className={`panel panel--chart actual-consumption-panel ${isSmallViewport ? 'energy-chart-panel--interactive' : ''}`} onClick={() => isSmallViewport && setSelectedChart({ type: 'actual', title: 'Actual consumption', note: 'Actual and optimum consumption readings across the full day.' })}>
        <div className="panel__header"><h2>Actual consumption</h2><span>vs optimum</span></div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={actualConsumptionHistory} margin={{ top: 8, right: 8, bottom: 4, left: 0 }}>
              <CartesianGrid stroke="#dfe3e8" vertical={false} />
              <XAxis dataKey="label" interval={0} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="actual" name="Actual Fuel Usage" stroke="#b7662b" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="optimum" name="Optimum Fuel Usage" stroke="#38598b" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
       </section>

       <section className={`panel panel--chart ${isSmallViewport ? 'energy-chart-panel--interactive' : ''}`} onClick={() => isSmallViewport && setSelectedChart({ type: 'operating', title: 'Operating time, load & fuel comparison', note: 'Hourly fuel and load values remain available in the enlarged view.' })}>
        <div className="panel__header"><h2>Operating time, load &amp; fuel comparison</h2><span>{currentDay}</span></div>
        <div className="chart-wrap chart-wrap--operating">
          <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={operatingLoadData} margin={{ top: 12, right: 12, bottom: 30, left: 0 }}>
              <CartesianGrid stroke="#dfe3e8" />
            <XAxis
              dataKey={isSmallViewport ? 'chartHour' : 'time'}
              name="Time of day"
              interval={isSmallViewport ? 0 : 1}
              ticks={isSmallViewport ? [0, 4, 8, 12, 16, 20, 24] : undefined}
              domain={isSmallViewport ? [0, 24] : undefined}
              tickFormatter={isSmallViewport ? (hour) => `${String(hour).padStart(2, '0')}:00` : undefined}
              tick={{ fontSize: 10, angle: isSmallViewport ? 0 : -35, textAnchor: isSmallViewport ? 'middle' : 'end', dx: isSmallViewport ? 0 : 4 }}
              tickMargin={isSmallViewport ? 4 : 8}
              tickLine={false}
            />
            <YAxis yAxisId="fuel" name="Fuel consumption" unit=" L" tick={{ fontSize: 10 }} tickLine={false} />
            <YAxis yAxisId="load" orientation="right" name="Load" unit=" KG" tick={{ fontSize: 10 }} tickLine={false} />
            <Tooltip
              formatter={(value, name) => [
                `${value} ${name === 'fuelConsumption' ? 'L' : 'KG'}`,
                name === 'fuelConsumption' ? 'Fuel (in L)' : 'Load',
              ]}
              labelFormatter={(label) => `Time: ${isSmallViewport ? `${String(label).padStart(2, '0')}:00` : label}`}
            />
            <Legend />
            <Bar yAxisId="fuel" dataKey="fuelConsumption" name="Fuel (in L)" fill="#b7662b" barCategoryGap="0%" barGap={0} minPointSize={2} />
            <Line yAxisId="load" type="monotone" dataKey="loadKg" name="Load (KG)" stroke="#38598b" strokeWidth={2.5} dot={{ r: 2 }} />
          </ComposedChart>
          </ResponsiveContainer>
        </div>
        {selectedChart && (
          <FuelChartModal
            {...selectedChart}
            fuelHistoryData={fuelHistoryData}
            actualData={actualConsumptionHistory}
            operatingData={operatingLoadData}
            onClose={() => setSelectedChart(null)}
          />
        )}
        <p className="chart-caption">Each adjacent bar represents one hour; the line tracks carried load in kilograms, including idle periods.</p>
       </section>

      <section className="panel">
        <div className="panel__header">
          <h2>Daily and weekly consumption</h2>
          <span>Summary</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Fuel used</th>
              <th>Average rate</th>
            </tr>
          </thead>
          <tbody>
            {fuelDailyData.map((entry) => (
              <tr key={entry.day}>
                <td>{entry.day}</td>
                <td>{entry.totalFuel} L</td>
                <td>{entry.avgRate} L/h</td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
       </section>
      </div>
    </div>
  );
}

export default FuelUsagePage;
