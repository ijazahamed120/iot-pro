import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import { vendor, marketPrice } from '../data/mockData';
import { getGreeting, formatToday } from '../utils/format';

const WelcomeHeader = () => {
  const changePct = (((marketPrice.today - marketPrice.yesterday) / marketPrice.yesterday) * 100).toFixed(1);

  return (
    <Motion.section
      className="vd-welcome"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      aria-label="Vendor welcome"
    >
      <div className="vd-welcome__left">
        <p className="vd-welcome__greeting">{getGreeting()},</p>
        <h1 className="vd-welcome__name">{vendor.name}</h1>
        <div className="vd-welcome__meta">
          <span><FiMapPin aria-hidden="true" /> {vendor.location}</span>
          <span><FiCalendar aria-hidden="true" /> {formatToday()}</span>
        </div>
        <p className="vd-welcome__tagline">
          48 sellers within 20 km have fresh copra stock today. Premium-grade lots are moving fast — three of your preferred warehouses updated prices this morning.
        </p>
      </div>
      <Motion.div
        className="vd-welcome__price"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span className="vd-welcome__price-label">Current Market Price</span>
        <span className="vd-welcome__price-value">₹{marketPrice.today}<small>/kg</small></span>
        <span className="vd-welcome__price-change">
          <FiTrendingUp aria-hidden="true" /> +{changePct}% vs yesterday
        </span>
      </Motion.div>
    </Motion.section>
  );
};

export default WelcomeHeader;
