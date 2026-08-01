export const vendor = {
  name: 'ABC Traders',
  location: 'Pollachi, Tamil Nadu',
  avatarInitials: 'AT',
};

export const marketPrice = {
  today: 112,
  yesterday: 110,
  weeklyChange: 2.8,
  monthlyChange: 5.4,
  recommendation:
    'Market prices are expected to remain stable this week. Consider locking in bulk orders with nearby premium-grade sellers before the festival season demand pushes prices upward.',
};

export const overviewStats = [
  { id: 'sellers', label: 'Nearby Sellers', value: 48, suffix: '', icon: 'store', trend: [38, 40, 41, 44, 45, 48], change: '+6 this month' },
  { id: 'products', label: 'Available Products', value: 126, suffix: '', icon: 'box', trend: [98, 104, 110, 115, 121, 126], change: '+12 this week' },
  { id: 'pending', label: 'Pending Orders', value: 4, suffix: '', icon: 'clock', trend: [7, 6, 5, 6, 5, 4], change: '2 awaiting pickup' },
  { id: 'completed', label: 'Completed Orders', value: 38, suffix: '', icon: 'check', trend: [22, 26, 29, 32, 35, 38], change: '+3 this week' },
  { id: 'price', label: "Today's Market Price", value: 112, prefix: '₹', suffix: '/kg', icon: 'rupee', trend: [104, 106, 108, 110, 110, 112], change: '+1.8% vs yesterday' },
  { id: 'quality', label: 'Average Product Quality', value: null, display: 'Excellent', icon: 'award', trend: [82, 84, 86, 88, 90, 92], change: '92% premium grade' },
  { id: 'purchased', label: 'Total Purchased This Month', value: 18.4, suffix: ' Tons', decimals: 1, icon: 'scale', trend: [12.1, 13.5, 14.8, 16.2, 17.5, 18.4], change: '+21% vs last month' },
];

export const sellers = [
  {
    id: 'SLR-1042', name: 'Kaveri Copra Estates', owner: 'R. Subramaniam',
    distance: 3.2, travelTime: '12 min', price: 109, quality: 'Premium', qualityScore: 96,
    stock: 8.5, location: 'Kinathukadavu', rating: 4.9, reviews: 214, verified: true,
    storageHealth: 97, gradient: ['#1b4332', '#2d6a4f'], mapPos: { x: 46, y: 38 },
  },
  {
    id: 'SLR-1087', name: 'Anamalai Agro Traders', owner: 'K. Palanisamy',
    distance: 5.8, travelTime: '18 min', price: 111, quality: 'Premium', qualityScore: 94,
    stock: 12.2, location: 'Anamalai', rating: 4.8, reviews: 189, verified: true,
    storageHealth: 95, gradient: ['#2d6a4f', '#40916c'], mapPos: { x: 62, y: 55 },
  },
  {
    id: 'SLR-1120', name: 'Palani Hills Copra Co.', owner: 'M. Devaraj',
    distance: 7.4, travelTime: '24 min', price: 108, quality: 'Grade A', qualityScore: 90,
    stock: 6.8, location: 'Udumalpet', rating: 4.7, reviews: 156, verified: true,
    storageHealth: 92, gradient: ['#40916c', '#52b788'], mapPos: { x: 72, y: 30 },
  },
  {
    id: 'SLR-1156', name: 'Sree Murugan Warehouses', owner: 'S. Karthikeyan',
    distance: 9.1, travelTime: '28 min', price: 112, quality: 'Premium', qualityScore: 95,
    stock: 15.6, location: 'Pollachi South', rating: 4.8, reviews: 243, verified: true,
    storageHealth: 96, gradient: ['#081c15', '#1b4332'], mapPos: { x: 38, y: 62 },
  },
  {
    id: 'SLR-1201', name: 'Coimbatore Copra Hub', owner: 'V. Rajendran',
    distance: 11.5, travelTime: '34 min', price: 107, quality: 'Grade A', qualityScore: 88,
    stock: 22.4, location: 'Kinathukadavu East', rating: 4.6, reviews: 178, verified: true,
    storageHealth: 90, gradient: ['#344e41', '#3a5a40'], mapPos: { x: 55, y: 18 },
  },
  {
    id: 'SLR-1248', name: 'Thondamuthur Farms', owner: 'P. Senthil Kumar',
    distance: 13.7, travelTime: '40 min', price: 110, quality: 'Grade A', qualityScore: 89,
    stock: 9.3, location: 'Thondamuthur', rating: 4.7, reviews: 134, verified: true,
    storageHealth: 93, gradient: ['#3a5a40', '#588157'], mapPos: { x: 24, y: 28 },
  },
  {
    id: 'SLR-1290', name: 'Valparai Valley Copra', owner: 'A. Muthukumar',
    distance: 16.2, travelTime: '48 min', price: 106, quality: 'Grade B', qualityScore: 82,
    stock: 18.9, location: 'Valparai Road', rating: 4.5, reviews: 98, verified: false,
    storageHealth: 86, gradient: ['#588157', '#a3b18a'], mapPos: { x: 80, y: 70 },
  },
  {
    id: 'SLR-1334', name: 'Dharapuram Agri Depot', owner: 'G. Chinnaswamy',
    distance: 19.8, travelTime: '55 min', price: 105, quality: 'Grade B', qualityScore: 80,
    stock: 25.1, location: 'Dharapuram', rating: 4.4, reviews: 87, verified: true,
    storageHealth: 84, gradient: ['#6b705c', '#a5a58d'], mapPos: { x: 15, y: 72 },
  },
];

const productSellers = [0, 1, 2, 3, 4, 5, 6, 7];
const productNames = [
  'Milling Copra — Sun Dried', 'Edible Copra — Ball Type', 'Premium White Copra',
  'Milling Copra — Smoke Dried', 'Edible Copra — Cup Type', 'Organic Certified Copra',
  'Milling Copra — Grade A', 'Premium Ball Copra', 'Edible Copra — Select',
  'White Copra — Export Grade', 'Milling Copra — Bulk Lot', 'Cup Copra — Premium',
  'Sun Dried Copra — Fresh Lot', 'Ball Copra — Festival Grade', 'Milling Copra — Standard',
];

export const products = productNames.map((name, i) => {
  const seller = sellers[productSellers[i % productSellers.length]];
  const qualities = ['Premium', 'Grade A', 'Premium', 'Grade A', 'Premium', 'Premium', 'Grade A', 'Premium', 'Grade A', 'Premium', 'Grade B', 'Premium', 'Grade A', 'Premium', 'Grade B'];
  const prices = [114, 112, 118, 109, 113, 121, 110, 116, 111, 119, 106, 117, 112, 115, 107];
  const quantities = [2.4, 5.1, 1.8, 8.2, 3.6, 1.2, 6.5, 2.9, 4.4, 2.1, 12.5, 1.6, 3.8, 2.2, 9.7];
  return {
    id: `PRD-${2100 + i * 7}`,
    name,
    seller: seller.name,
    sellerId: seller.id,
    quality: qualities[i],
    price: prices[i],
    distance: seller.distance,
    quantity: quantities[i],
    warehouseHealth: seller.storageHealth,
    verified: seller.verified,
    hue: [(28 + i * 9) % 45 + 20],
  };
});

export const orders = [
  {
    id: 'ORD-78412', seller: 'Kaveri Copra Estates', product: 'Premium White Copra',
    quantity: 2.5, price: 118, total: 295000, status: 'In Transit',
    pickupDate: '2 Aug 2026', paymentStatus: 'Paid',
  },
  {
    id: 'ORD-78398', seller: 'Sree Murugan Warehouses', product: 'Milling Copra — Sun Dried',
    quantity: 4.0, price: 112, total: 448000, status: 'Confirmed',
    pickupDate: '4 Aug 2026', paymentStatus: 'Advance Paid',
  },
  {
    id: 'ORD-78356', seller: 'Anamalai Agro Traders', product: 'Edible Copra — Ball Type',
    quantity: 1.8, price: 113, total: 203400, status: 'Awaiting Pickup',
    pickupDate: '3 Aug 2026', paymentStatus: 'Pending',
  },
  {
    id: 'ORD-78290', seller: 'Palani Hills Copra Co.', product: 'Milling Copra — Grade A',
    quantity: 3.2, price: 108, total: 345600, status: 'Completed',
    pickupDate: '28 Jul 2026', paymentStatus: 'Paid',
  },
  {
    id: 'ORD-78241', seller: 'Coimbatore Copra Hub', product: 'Milling Copra — Bulk Lot',
    quantity: 6.0, price: 106, total: 636000, status: 'Completed',
    pickupDate: '25 Jul 2026', paymentStatus: 'Paid',
  },
];

export const notifications = [
  { id: 1, type: 'success', title: 'Order Accepted', message: 'Kaveri Copra Estates accepted order ORD-78412 for 2.5 tons of Premium White Copra.', time: '14 min ago' },
  { id: 2, type: 'price', title: 'Price Reduced', message: 'Coimbatore Copra Hub reduced Milling Copra price from ₹109 to ₹107/kg.', time: '1 hr ago' },
  { id: 3, type: 'seller', title: 'New Seller Nearby', message: 'Thondamuthur Farms (13.7 km away) joined CopraSense with 9.3 tons of Grade A stock.', time: '3 hrs ago' },
  { id: 4, type: 'reminder', title: 'Pickup Reminder', message: 'Pickup for order ORD-78356 from Anamalai Agro Traders is scheduled tomorrow, 3 Aug.', time: '5 hrs ago' },
  { id: 5, type: 'update', title: 'Marketplace Update', message: '12 new copra lots listed within 20 km of Pollachi in the last 24 hours.', time: 'Yesterday' },
];

export const monthlyPurchases = [
  { month: 'Feb', tons: 11.2 }, { month: 'Mar', tons: 13.8 }, { month: 'Apr', tons: 12.5 },
  { month: 'May', tons: 15.1 }, { month: 'Jun', tons: 16.7 }, { month: 'Jul', tons: 18.4 },
];

export const avgBuyingPrice = [
  { month: 'Feb', price: 98 }, { month: 'Mar', price: 101 }, { month: 'Apr', price: 104 },
  { month: 'May', price: 103 }, { month: 'Jun', price: 108 }, { month: 'Jul', price: 111 },
];

export const supplierDistribution = [
  { name: 'Kaveri Copra Estates', value: 28 },
  { name: 'Sree Murugan Warehouses', value: 24 },
  { name: 'Anamalai Agro Traders', value: 18 },
  { name: 'Palani Hills Copra Co.', value: 16 },
  { name: 'Others', value: 14 },
];

export const priceHistory = [
  { day: 'Mon', price: 108 }, { day: 'Tue', price: 109 }, { day: 'Wed', price: 110 },
  { day: 'Thu', price: 109 }, { day: 'Fri', price: 110 }, { day: 'Sat', price: 111 }, { day: 'Today', price: 112 },
];
