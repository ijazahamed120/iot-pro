import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiCheckCircle, FiTrendingDown, FiUserPlus, FiBell, FiGlobe,
} from 'react-icons/fi';
import { notifications } from '../../data/mockData';

const TYPE_META = {
  success: { icon: FiCheckCircle, cls: 'success' },
  price: { icon: FiTrendingDown, cls: 'price' },
  seller: { icon: FiUserPlus, cls: 'seller' },
  reminder: { icon: FiBell, cls: 'reminder' },
  update: { icon: FiGlobe, cls: 'update' },
};

const NotificationsPanel = () => (
  <section className="vd-section" aria-labelledby="vd-notifications-title">
    <div className="vd-section__head">
      <div>
        <h2 id="vd-notifications-title" className="vd-section__title">Notifications</h2>
        <p className="vd-section__subtitle">5 updates since your last visit</p>
      </div>
      <button type="button" className="vd-btn vd-btn--outline">Mark All Read</button>
    </div>
    <ul className="vd-notifications">
      {notifications.map((n, i) => {
        const meta = TYPE_META[n.type];
        const Icon = meta.icon;
        return (
          <Motion.li
            key={n.id}
            className="vd-notification"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.35, delay: i * 0.07 }}
          >
            <span className={`vd-notification__icon vd-notification__icon--${meta.cls}`} aria-hidden="true">
              <Icon />
            </span>
            <div className="vd-notification__body">
              <div className="vd-notification__head">
                <h3>{n.title}</h3>
                <time>{n.time}</time>
              </div>
              <p>{n.message}</p>
            </div>
          </Motion.li>
        );
      })}
    </ul>
  </section>
);

export default NotificationsPanel;
