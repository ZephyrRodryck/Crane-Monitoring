import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { craneOverview, energyDailyBreakdown, energyHistory } from '../data/mockData';

function EnergyUsagePage() {
  const weeklyTotal = energyDailyBreakdown.reduce((sum, item) => sum + Number(item.totalEnergy), 0);
  const peakDay = [...energyDailyBreakdown].sort((a, b) => b.totalEnergy - a.totalEnergy)[0];

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">Energy</p>
          <h1>Energy usage</h1>
        </div>
      </div>

      <div className="stats-grid stats-grid--compact">
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Current load</span>
          </div>
          <div className="stat-card__value">{craneOverview.energyUsage} kWh</div>
          <div className="stat-card__detail">Live usage</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Weekly total</span>
          </div>
          <div className="stat-card__value">{weeklyTotal} kWh</div>
          <div className="stat-card__detail">Past 7 days</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Peak day</span>
          </div>
          <div className="stat-card__value">{peakDay.day}</div>
          <div className="stat-card__detail">{peakDay.totalEnergy} kWh</div>
        </div>
      </div>

      <section className="panel panel--chart">
        <div className="panel__header">
          <h2>Historical energy use</h2>
          <span>7-day overview</span>
        </div>
        <div className="chart-wrap chart-wrap--large">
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
      </section>

      <section className="panel">
        <div className="panel__header">
          <h2>Daily and weekly statistics</h2>
          <span>Consumption summary</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Total demand</th>
              <th>Peak load</th>
            </tr>
          </thead>
          <tbody>
            {energyDailyBreakdown.map((entry) => (
              <tr key={entry.day}>
                <td>{entry.day}</td>
                <td>{entry.totalEnergy} kWh</td>
                <td>{entry.peakLoad}</td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default EnergyUsagePage;
