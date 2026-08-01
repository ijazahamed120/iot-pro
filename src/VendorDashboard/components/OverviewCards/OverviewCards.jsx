import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiShoppingBag, FiBox, FiClock, FiCheckCircle, FiAward, FiBarChart2,
} from 'react-icons/fi';
import { FaRupeeSign } from 'react-icons/fa';
import { overviewStats } from '../../data/mockData';
import { useCountUp } from '../../hooks/useCountUp';

const ICONS = {
  store: FiShoppingBag,
  box: FiBox,
  clock: FiClock,
  check: FiCheckCircle,
  rupee: FaRupeeSign,
  award: FiAward,
  scale: FiBarChart2,
};

const MiniTrend = ({ points }) => {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * 64;
      const y = 22 - ((p - min) / range) * 18;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg className="vd-stat__trend" viewBox="0 0 64 24" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

const StatCard = ({ stat, index }) => {
  const { ref, value } = useCountUp(stat.value, { decimals: stat.decimals || 0 });
  const Icon = ICONS[stat.icon];

  return (
    <Motion.article
      className="vd-stat"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      aria-label={stat.label}
    >
      <div className="vd-stat__icon" aria-hidden="true"><Icon /></div>
      <div className="vd-stat__body">
        <span className="vd-stat__label">{stat.label}</span>
        <span className="vd-stat__value" ref={ref}>
          {stat.display ?? `${stat.prefix || ''}${value}${stat.suffix || ''}`}
        </span>
        <span className="vd-stat__change">{stat.change}</span>
      </div>
      <MiniTrend points={stat.trend} />
    </Motion.article>
  );
};

const OverviewCards = () => (
  <section className="vd-section" aria-labelledby="vd-overview-title">
    <h2 id="vd-overview-title" className="vd-section__title">Business Overview</h2>
    <div className="vd-stats-grid">
      {overviewStats.map((stat, i) => (
        <StatCard key={stat.id} stat={stat} index={i} />
      ))}
    </div>
  </section>
);

export default OverviewCards;
