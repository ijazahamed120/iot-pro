import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiInfo, FiCalendar } from 'react-icons/fi';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import { marketPrice, priceHistory } from '../data/mockData';

const PriceCard = ({ label, value, sub, up, index }) => (
  <Motion.div
    className="vd-price-card"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.08 }}
  >
    <span className="vd-price-card__label">{label}</span>
    <span className="vd-price-card__value">{value}</span>
    <span className={`vd-price-card__sub ${up == null ? '' : up ? 'vd-price-card__sub--up' : 'vd-price-card__sub--down'}`}>
      {up != null && (up ? <FiTrendingUp aria-hidden="true" /> : <FiTrendingDown aria-hidden="true" />)}
      {sub}
    </span>
  </Motion.div>
);

const MarketPriceOverview = () => (
  <section className="vd-section" aria-labelledby="vd-price-title">
    <div className="vd-section__head">
      <div>
        <h2 id="vd-price-title" className="vd-section__title">Market Price Overview</h2>
        <p className="vd-section__subtitle">Pollachi regional copra market · updated hourly</p>
      </div>
    </div>

    <div className="vd-price-grid">
      <PriceCard index={0} label="Today's Price" value={`₹${marketPrice.today}/kg`} sub="+1.8% vs yesterday" up />
      <PriceCard index={1} label="Yesterday" value={`₹${marketPrice.yesterday}/kg`} sub="Closed steady" />
      <PriceCard index={2} label="Weekly Trend" value={`+${marketPrice.weeklyChange}%`} sub="7-day movement" up />
      <PriceCard index={3} label="Monthly Trend" value={`+${marketPrice.monthlyChange}%`} sub="30-day movement" up />
    </div>

    <div className="vd-price-panel">
      <div className="vd-price-chart" aria-label="Price trend over the past week">
        <h3 className="vd-price-chart__title"><FiCalendar aria-hidden="true" /> 7-Day Price Movement</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={priceHistory} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="vd-price-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2d6a4f" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2d6a4f" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,106,79,0.12)" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#5c6f64' }} axisLine={false} tickLine={false} />
            <YAxis domain={['dataMin - 2', 'dataMax + 2']} tick={{ fontSize: 12, fill: '#5c6f64' }} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v) => [`₹${v}/kg`, 'Price']} />
            <Area type="monotone" dataKey="price" stroke="#2d6a4f" strokeWidth={2.5} fill="url(#vd-price-fill)" animationDuration={1200} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <Motion.aside
        className="vd-price-recommendation"
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        aria-label="Market recommendation"
      >
        <span className="vd-price-recommendation__icon" aria-hidden="true"><FiInfo /></span>
        <h3>Market Recommendation</h3>
        <p>{marketPrice.recommendation}</p>
        <span className="vd-price-recommendation__tag">Outlook: Stable</span>
      </Motion.aside>
    </div>
  </section>
);

export default MarketPriceOverview;
