// ─── SEATER MULTIPLIERS ───
export const SEATER_OPTIONS = [
  { value: 4,  label: '4 Seater',  emoji: '🚗', multiplier: 1.0,  description: 'Hatchback / Sedan' },
  { value: 6,  label: '6 Seater',  emoji: '🚙', multiplier: 1.4,  description: 'SUV / Innova' },
  { value: 7,  label: '7 Seater',  emoji: '🚐', multiplier: 1.55, description: 'MPV / Ertiga' },
  { value: 15, label: '15 Seater', emoji: '🚌', multiplier: 2.2,  description: 'Mini Bus / Tempo' },
  { value: 30, label: '30 Seater', emoji: '🚌', multiplier: 3.8,  description: 'Medium Bus' },
  { value: 45, label: '45 Seater', emoji: '🚍', multiplier: 5.5,  description: 'Standard Bus' },
  { value: 50, label: '50 Seater', emoji: '🚍', multiplier: 6.0,  description: 'Large Bus' },
  { value: 60, label: '60 Seater', emoji: '🚍', multiplier: 7.0,  description: 'XL Bus' },
];

// ─── HOURLY PACKAGES (base 4-seater) ───
export const HOURLY_PACKAGES = [
  { hours: 1, km: 20,  basePrice: 800,  label: '1 Hr / 20 km' },
  { hours: 2, km: 40,  basePrice: 1400, label: '2 Hr / 40 km' },
  { hours: 3, km: 60,  basePrice: 2000, label: '3 Hr / 60 km' },
  { hours: 4, km: 80,  basePrice: 2500, label: '4 Hr / 80 km' },
];

// Base per-km rate for >4 hrs (4-seater)
export const PER_KM_RATE = 14; // ₹14/km base

// ─── SERVICE TYPES ───
export const SERVICE_TYPES = [
  { id: 'local',      label: 'Local Station',    emoji: '🏙️', desc: 'Within city limits, hourly packages' },
  { id: 'outstation', label: 'Outstation',        emoji: '🗺️', desc: 'Inter-city travel, per km pricing' },
  { id: 'own',        label: 'Own Usage',         emoji: '🔑', desc: 'Full day/half day at your disposal' },
  { id: 'driver',     label: 'Acting Driver',     emoji: '🧑‍✈️', desc: 'Driver for your own vehicle' },
];

// ─── TAX + TOLL ───
export const TAX_RATE  = 0.05; // 5% GST
export const TOLL_BASE = 150;  // flat ₹150 toll estimate (outstation)

// ─── OWN USAGE PACKAGES ───
export const OWN_USAGE = [
  { label: 'Half Day (4 hrs)', basePrice: 2500 },
  { label: 'Full Day (8 hrs)', basePrice: 4200 },
  { label: 'Full Day + Night',  basePrice: 6500 },
];

// ─── ACTING DRIVER RATES ───
export const DRIVER_RATES = [
  { label: 'Per Hour',    basePrice: 200 },
  { label: 'Half Day',    basePrice: 700 },
  { label: 'Full Day',    basePrice: 1200 },
  { label: 'Night Duty',  basePrice: 1800 },
];

export function getSeaterMultiplier(seats) {
  const s = SEATER_OPTIONS.find(o => o.value === seats);
  return s ? s.multiplier : 1;
}

export function calcHourlyPrice(pkg, seats) {
  const mult = getSeaterMultiplier(seats);
  return Math.round(pkg.basePrice * mult);
}

export function calcOutstationPrice(km, seats) {
  const mult = getSeaterMultiplier(seats);
  return Math.round(km * PER_KM_RATE * mult);
}

export function calcTotal(base, includeToll = false) {
  const tax  = Math.round(base * TAX_RATE);
  const toll = includeToll ? TOLL_BASE : 0;
  return { base, tax, toll, total: base + tax + toll };
}
