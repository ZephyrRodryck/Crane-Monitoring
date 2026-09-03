import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { craneOverview, fuelDailyBreakdown, fuelHistory } from '../data/mockData';

function FuelUsagePage() {
  const totalWeekly = fuelDailyBreakdown.reduce((sum, item) => sum + item.totalFuel, 0);
  const averageDaily = Math.round(totalWeekly / fuelDailyBreakdown.length);

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <p className="eyebrow">Fuel</p>
          <h1>Fuel usage</h1>
        </div>
      </div>

      <div className="stats-grid stats-grid--compact">
        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__title">Current rate</span>
          </div>
          <div className="stat-card__value">{craneOverview.fuelConsumption} L/h</div>
          <div className="stat-card__detail">Live consumption</div>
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

      <section className="panel panel--chart">
        <div className="panel__header">
          <h2>Historical fuel use</h2>
          <span>7-day trend</span>
        </div>
        <div className="chart-wrap chart-wrap--large">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fuelHistory}>
              <defs>
                <linearGradient id="fuelUsageFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#d68154" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#d68154" stopOpacity={0.06} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#dfe3e8" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#b7662b" fill="url(#fuelUsageFill)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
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
            {fuelDailyBreakdown.map((entry) => (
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
  );
}

export default FuelUsagePage;
