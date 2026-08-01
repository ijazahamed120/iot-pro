import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiShoppingBag, FiMapPin, FiTruck, FiHeart, FiTrendingUp, FiUser,
} from 'react-icons/fi';

const ACTIONS = [
  { icon: FiShoppingBag, label: 'Browse Marketplace' },
  { icon: FiMapPin, label: 'Nearby Sellers' },
  { icon: FiTruck, label: 'Track Orders' },
  { icon: FiHeart, label: 'Wishlist' },
  { icon: FiTrendingUp, label: 'Market Trends' },
  { icon: FiUser, label: 'Update Profile' },
];

const QuickActions = () => (
  <section className="vd-section" aria-labelledby="vd-actions-title">
    <h2 id="vd-actions-title" className="vd-section__title">Quick Actions</h2>
    <div className="vd-actions-grid">
      {ACTIONS.map((action, i) => {
        const Icon = action.icon;
        return (
          <Motion.button
            key={action.label}
            type="button"
            className="vd-action"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="vd-action__icon" aria-hidden="true"><Icon /></span>
            <span>{action.label}</span>
          </Motion.button>
        );
      })}
    </div>
  </section>
);

export default QuickActions;
