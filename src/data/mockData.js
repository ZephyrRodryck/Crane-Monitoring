export const craneOverview = {
  craneId: 'CRN-001',
  location: 'Site A - South Yard',
  status: 'Operational',
  totalOperatingHours: 126,
  fuelLevel: 68,
  fuelConsumption: 42.5,
  energyUsage: 18.7,
  currentLoad: 'Medium',
  lastUpdated: '08:45',
  fuelProfile: {
    tankCapacity: 200,
    optimumConsumption: 38,
    actualConsumption: 41.6,
    operatingPeriods: [
      { label: '06:00', duration: 2, load: 40 },
      { label: '10:00', duration: 3, load: 63 },
      { label: '15:00', duration: 2, load: 52 },
      { label: '19:00', duration: 1, load: 26 },
    ],
  },
};

export const fuelHistory = [
  { label: 'Mon', value: 38.4 },
  { label: 'Tue', value: 41.1 },
  { label: 'Wed', value: 39.7 },
  { label: 'Thu', value: 43.8 },
  { label: 'Fri', value: 45.6 },
  { label: 'Sat', value: 42.9 },
  { label: 'Sun', value: 40.5 },
];

export const energyHistory = [
  { label: 'Mon', value: 16.5 },
  { label: 'Tue', value: 17.2 },
  { label: 'Wed', value: 18.1 },
  { label: 'Thu', value: 19.6 },
  { label: 'Fri', value: 20.4 },
  { label: 'Sat', value: 18.9 },
  { label: 'Sun', value: 17.8 },
];

export const fuelDailyBreakdown = [
  { day: 'Mon', totalFuel: 245, avgRate: 10.2 },
  { day: 'Tue', totalFuel: 268, avgRate: 11.2 },
  { day: 'Wed', totalFuel: 251, avgRate: 10.5 },
  { day: 'Thu', totalFuel: 289, avgRate: 12.1 },
  { day: 'Fri', totalFuel: 301, avgRate: 12.5 },
  { day: 'Sat', totalFuel: 276, avgRate: 11.5 },
  { day: 'Sun', totalFuel: 258, avgRate: 10.7 },
];

export const energyDailyBreakdown = [
  { day: 'Mon', totalEnergy: 114, peakLoad: '12.4 kWh' },
  { day: 'Tue', totalEnergy: 121, peakLoad: '13.1 kWh' },
  { day: 'Wed', totalEnergy: 118, peakLoad: '12.8 kWh' },
  { day: 'Thu', totalEnergy: 136, peakLoad: '14.5 kWh' },
  { day: 'Fri', totalEnergy: 142, peakLoad: '15.2 kWh' },
  { day: 'Sat', totalEnergy: 129, peakLoad: '13.7 kWh' },
  { day: 'Sun', totalEnergy: 120, peakLoad: '12.9 kWh' },
];

export const recentAlerts = [
  {
    id: 1,
    level: 'warning',
    title: 'High fuel consumption detected',
    description: 'Fuel rate is 12% above the expected baseline over the last 4 hours.',
    timestamp: '12 minutes ago',
  },
  {
    id: 2,
    level: 'critical',
    title: 'Unusual energy usage',
    description: 'Energy consumption increased after the heavy-lift cycle started.',
    timestamp: '36 minutes ago',
  },
  {
    id: 3,
    level: 'warning',
    title: 'Crane operating for extended hours',
    description: 'The crane has exceeded the standard shift duration without maintenance review.',
    timestamp: '1 hour ago',
  },
  {
    id: 4,
    level: 'resolved',
    title: 'Minor maintenance alert cleared',
    description: 'Pressure readings returned to nominal levels after inspection.',
    timestamp: 'Today',
  },
];

export const alertsList = [
  ...recentAlerts,
  {
    id: 5,
    level: 'warning',
    title: 'Idle period below target',
    description: 'The crane was idling longer than expected during off-peak hours.',
    timestamp: 'Yesterday',
  },
  {
    id: 6,
    level: 'resolved',
    title: 'Temperature variance corrected',
    description: 'Cooling system stabilized after routine checks.',
    timestamp: '2 days ago',
  },
];
