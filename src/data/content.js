export const TESTIMONIALS = [
  { name: 'Priya Sharma',   role: 'Daily Commuter',     rating: 5, text: 'SpeedCabs has transformed my daily commute. Always punctual, drivers are courteous, and the app is seamless!', city: 'Chennai' },
  { name: 'Arjun Nair',     role: 'Corporate Client',   rating: 5, text: 'Our company uses SpeedCabs for all airport runs. The 45-seater bus service for team outings is incredible.', city: 'Coimbatore' },
  { name: 'Meera Iyer',     role: 'Weekend Traveller',  rating: 5, text: 'Booked an outstation trip to Pondicherry. Fair pricing with clear toll & tax breakdown. No surprises!', city: 'Bangalore' },
  { name: 'Karan Mehta',    role: 'Event Organiser',    rating: 5, text: 'Arranged 3 buses (50 seater each) for a wedding. SpeedCabs delivered flawlessly. Highly recommended!', city: 'Madurai' },
  { name: 'Sunita Rao',     role: 'Solo Traveller',     rating: 5, text: 'The "Own Usage" plan is perfect for shopping trips. Driver waited patiently all day. Value for money!', city: 'Hyderabad' },
  { name: 'Vikram Pillai',  role: 'Business Traveller', rating: 5, text: 'Acting driver service for my personal car was a game changer during my recovery. Professional and trusted.', city: 'Trivandrum' },
];

export const SERVICES_DATA = [
  { id: 'outstation', icon: '🗺️', title: 'Outstation',      color: '#FFD600', desc: 'Seamless inter-city journeys. Transparent per-km pricing with no hidden charges. GPS tracked the entire route.' },
  { id: 'local',      icon: '🏙️', title: 'Local Station',   color: '#FF6B35', desc: 'City rides on hourly packages. 1–4 hrs with fixed km limits. Simple, predictable, affordable.' },
  { id: 'own',        icon: '🔑', title: 'Own Usage',       color: '#00D4AA', desc: 'Book a driver for your full or half day. Use for errands, meetings, shopping — maximum flexibility.' },
  { id: 'driver',     icon: '🧑‍✈️', title: 'Acting Driver',  color: '#B794F4', desc: 'Send a professional driver to pilot your own vehicle. Perfect for long trips, recovery, or events.' },
];

export const FLEET_DATA = [
  { seats: 4,  emoji: '🚗', name: 'Hatchback / Sedan', examples: 'Swift, Dzire, Etios', multiplier: '1×' },
  { seats: 6,  emoji: '🚙', name: 'SUV / Innova',      examples: 'Innova, Ertiga 6',    multiplier: '1.4×' },
  { seats: 7,  emoji: '🚐', name: 'MPV / Ertiga',      examples: 'Ertiga 7, Lodgy',     multiplier: '1.55×' },
  { seats: 15, emoji: '🚌', name: 'Mini Bus',           examples: 'Tempo Traveller',     multiplier: '2.2×' },
  { seats: 30, emoji: '🚌', name: 'Medium Bus',         examples: '30-seat AC Coach',    multiplier: '3.8×' },
  { seats: 45, emoji: '🚍', name: 'Standard Bus',       examples: '45-seat AC Bus',      multiplier: '5.5×' },
  { seats: 50, emoji: '🚍', name: 'Large Bus',          examples: '50-seat AC Bus',      multiplier: '6×' },
  { seats: 60, emoji: '🚍', name: 'XL Bus',             examples: '60-seat AC Coach',    multiplier: '7×' },
];

export const STATS = [
  { num: '50K+', label: 'Happy Riders' },
  { num: '4.9★', label: 'Rating' },
  { num: '200+', label: 'Drivers' },
  { num: '24/7', label: 'Availability' },
];

export const FAQ = [
  { q: 'How is toll charged?', a: 'Tolls are charged at actuals. An estimated ₹150 is shown at booking for outstation trips. Final toll amount is adjusted on trip completion.' },
  { q: 'What taxes apply?', a: '5% GST is applied on the base fare. This is shown clearly during booking before you confirm.' },
  { q: 'What if I exceed the km limit in an hourly package?', a: 'Extra km beyond the package limit are billed at ₹14/km (base rate, multiplied by your seater factor).' },
  { q: 'Can I book a 60-seater bus for a wedding?', a: 'Absolutely! All bus sizes (15–60 seater) are available. Call us for group bookings above 3 vehicles.' },
  { q: 'What is Acting Driver service?', a: 'We send a professional driver to your location to drive your own car. Ideal when you need a trusted driver without renting our vehicle.' },
  { q: 'Is night travel available?', a: 'Yes, SpeedCabs operates 24×7×365. Night duty (outstation or own usage) has a small night allowance included in pricing.' },
];
