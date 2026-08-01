import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiSearch, FiBell, FiHeart, FiShoppingCart, FiMenu, FiX, FiChevronDown,
} from 'react-icons/fi';
import { vendor } from '../data/mockData';

const NAV_LINKS = ['Dashboard', 'Marketplace', 'Nearby Sellers', 'Orders', 'Market Trends'];

const TopNav = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Dashboard');

  return (
    <header className="vd-topnav" role="banner">
      <div className="vd-topnav__inner">
        <a href="#vd-main" className="sr-only">Skip to main content</a>
        <div className="vd-topnav__brand">
          <span className="vd-topnav__logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
              <circle cx="12" cy="12" r="10" fill="#2d6a4f" />
              <path d="M12 5c-3 2.5-4.5 5.5-4.5 8.5 0 2.5 2 4.5 4.5 4.5s4.5-2 4.5-4.5C16.5 10.5 15 7.5 12 5z" fill="#b7e4c7" />
            </svg>
          </span>
          <span className="vd-topnav__name">Copra<em>Sense</em></span>
          <span className="vd-topnav__portal">Vendor Portal</span>
        </div>

        <nav className="vd-topnav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className={`vd-topnav__link ${active === link ? 'vd-topnav__link--active' : ''}`}
              onClick={() => setActive(link)}
              aria-current={active === link ? 'page' : undefined}
            >
              {link}
            </button>
          ))}
        </nav>

        <div className="vd-topnav__search" role="search">
          <FiSearch aria-hidden="true" />
          <input type="search" placeholder="Search sellers, products, orders…" aria-label="Search sellers, products or orders" />
        </div>

        <div className="vd-topnav__actions">
          <button type="button" className="vd-topnav__icon-btn" aria-label="Wishlist, 6 items">
            <FiHeart aria-hidden="true" />
            <span className="vd-topnav__badge">6</span>
          </button>
          <button type="button" className="vd-topnav__icon-btn" aria-label="Purchase requests, 2 pending">
            <FiShoppingCart aria-hidden="true" />
            <span className="vd-topnav__badge">2</span>
          </button>
          <button type="button" className="vd-topnav__icon-btn" aria-label="Notifications, 5 unread">
            <FiBell aria-hidden="true" />
            <span className="vd-topnav__badge vd-topnav__badge--alert">5</span>
          </button>
          <button type="button" className="vd-topnav__profile" aria-label={`Account menu for ${vendor.name}`}>
            <span className="vd-topnav__avatar" aria-hidden="true">{vendor.avatarInitials}</span>
            <span className="vd-topnav__profile-name">{vendor.name}</span>
            <FiChevronDown aria-hidden="true" />
          </button>
          <button
            type="button"
            className="vd-topnav__menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <Motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="vd-topnav__mobile"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className={`vd-topnav__mobile-link ${active === link ? 'vd-topnav__mobile-link--active' : ''}`}
              onClick={() => { setActive(link); setOpen(false); }}
            >
              {link}
            </button>
          ))}
        </Motion.nav>
      )}
    </header>
  );
};

export default TopNav;
