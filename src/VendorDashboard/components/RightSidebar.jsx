import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiAward, FiTag, FiMapPin, FiTruck, FiSun, FiStar,
} from 'react-icons/fi';
import { sellers, orders } from '../data/mockData';
import { sortSellers } from '../utils/sortSellers';
import { formatDistance, formatPricePerKg } from '../utils/format';

const bestPrice = [...sellers].sort((a, b) => a.price - b.price)[0];
const nearest = sortSellers(sellers)[0];
const recommended = [...sellers].sort((a, b) => b.qualityScore - a.qualityScore)[0];
const upcomingPickup = orders.find((o) => o.status === 'Awaiting Pickup');

const SidebarCard = ({ icon, title, children, index }) => {
  const Icon = icon;
  return (
  <Motion.div
    className="vd-sidebar__card"
    initial={{ opacity: 0, x: 26 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.45, delay: index * 0.08 }}
  >
    <h3 className="vd-sidebar__card-title"><Icon aria-hidden="true" /> {title}</h3>
    {children}
  </Motion.div>
  );
};

const RightSidebar = () => (
  <aside className="vd-sidebar" aria-label="Today's summary">
    <SidebarCard icon={FiSun} title="Today's Summary" index={0}>
      <ul className="vd-sidebar__list">
        <li><span>Market Price</span><strong>₹112/kg</strong></li>
        <li><span>Active Orders</span><strong>4</strong></li>
        <li><span>Pickups Scheduled</span><strong>2</strong></li>
        <li><span>New Listings</span><strong>12</strong></li>
      </ul>
    </SidebarCard>

    <SidebarCard icon={FiAward} title="Recommended Seller" index={1}>
      <p className="vd-sidebar__highlight">{recommended.name}</p>
      <p className="vd-sidebar__detail">
        <FiStar aria-hidden="true" /> {recommended.rating} · {recommended.quality} · {formatPricePerKg(recommended.price)}
      </p>
      <p className="vd-sidebar__detail"><FiMapPin aria-hidden="true" /> {formatDistance(recommended.distance)} away</p>
    </SidebarCard>

    <SidebarCard icon={FiTag} title="Best Price Today" index={2}>
      <p className="vd-sidebar__highlight">{formatPricePerKg(bestPrice.price)}</p>
      <p className="vd-sidebar__detail">{bestPrice.name} · {formatDistance(bestPrice.distance)}</p>
    </SidebarCard>

    <SidebarCard icon={FiMapPin} title="Nearest Warehouse" index={3}>
      <p className="vd-sidebar__highlight">{nearest.name}</p>
      <p className="vd-sidebar__detail">{formatDistance(nearest.distance)} · {nearest.travelTime} drive · {nearest.stock} Tons in stock</p>
    </SidebarCard>

    <SidebarCard icon={FiTruck} title="Upcoming Pickup" index={4}>
      <p className="vd-sidebar__highlight">{upcomingPickup.pickupDate}</p>
      <p className="vd-sidebar__detail">{upcomingPickup.id} · {upcomingPickup.quantity} Tons from {upcomingPickup.seller}</p>
    </SidebarCard>

    <SidebarCard icon={FiSun} title="Buying Tips" index={5}>
      <ul className="vd-sidebar__tips">
        <li>Moisture below 6% keeps milling copra at premium grade — check storage health before ordering.</li>
        <li>Buying within 10 km typically saves ₹1.5–2/kg in transport costs.</li>
        <li>Lock advance payments with verified sellers to secure festival-season stock early.</li>
      </ul>
    </SidebarCard>
  </aside>
);

export default RightSidebar;
