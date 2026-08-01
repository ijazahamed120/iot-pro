export const formatINR = (amount) =>
  `₹${amount.toLocaleString('en-IN')}`;

export const formatPricePerKg = (price) => `₹${price}/kg`;

export const formatTons = (tons) => `${tons.toLocaleString('en-IN', { maximumFractionDigits: 1 })} Tons`;

export const formatDistance = (km) => `${km.toLocaleString('en-IN', { maximumFractionDigits: 1 })} km`;

export function getGreeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function formatToday(date = new Date()) {
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
