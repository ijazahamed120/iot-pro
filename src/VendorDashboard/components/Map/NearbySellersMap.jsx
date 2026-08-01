import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiClock, FiX, FiCheckCircle, FiSend } from 'react-icons/fi';
import { sellers, vendor } from '../../data/mockData';
import { formatDistance, formatPricePerKg } from '../../utils/format';

const VENDOR_POS = { x: 42, y: 46 };

const NearbySellersMap = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section className="vd-section" aria-labelledby="vd-map-title">
      <div className="vd-section__head">
        <div>
          <h2 id="vd-map-title" className="vd-section__title">Nearby Sellers Map</h2>
          <p className="vd-section__subtitle">8 top-rated warehouses within 20 km of {vendor.location.split(',')[0]}</p>
        </div>
      </div>

      <div className="vd-map">
        <svg className="vd-map__canvas" viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="vd-map-grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M8 0H0V8" fill="none" stroke="rgba(45,106,79,0.12)" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100" height="80" fill="url(#vd-map-grid)" />
          <path d="M0 30 Q25 22 42 46 T100 52" fill="none" stroke="rgba(45,106,79,0.28)" strokeWidth="1.4" strokeDasharray="0.5 0" />
          <path d="M20 80 Q34 55 42 46 T60 0" fill="none" stroke="rgba(45,106,79,0.2)" strokeWidth="1" />
          <path d="M0 62 Q40 66 70 58 T100 66" fill="none" stroke="rgba(64,145,108,0.25)" strokeWidth="2.4" />
          {sellers.map((s) => (
            <line
              key={s.id}
              x1={VENDOR_POS.x} y1={VENDOR_POS.y * 0.8}
              x2={s.mapPos.x} y2={s.mapPos.y * 0.8}
              stroke={selected?.id === s.id ? 'rgba(45,106,79,0.7)' : 'rgba(45,106,79,0.14)'}
              strokeWidth={selected?.id === s.id ? 0.6 : 0.35}
              strokeDasharray="1.4 1"
            />
          ))}
        </svg>

        <div className="vd-map__marker vd-map__marker--vendor" style={{ left: `${VENDOR_POS.x}%`, top: `${VENDOR_POS.y}%` }}>
          <span className="vd-map__pulse" aria-hidden="true" />
          <span className="vd-map__marker-label">You · {vendor.location.split(',')[0]}</span>
        </div>

        {sellers.map((s, i) => (
          <Motion.button
            key={s.id}
            type="button"
            className={`vd-map__marker vd-map__marker--seller ${selected?.id === s.id ? 'vd-map__marker--selected' : ''}`}
            style={{ left: `${s.mapPos.x}%`, top: `${s.mapPos.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.08, type: 'spring', stiffness: 300 }}
            onClick={() => setSelected(selected?.id === s.id ? null : s)}
            aria-label={`${s.name}, ${formatDistance(s.distance)} away, ${formatPricePerKg(s.price)}`}
            aria-expanded={selected?.id === s.id}
          >
            <FiMapPin aria-hidden="true" />
            <span className="vd-map__marker-price">₹{s.price}</span>
          </Motion.button>
        ))}

        <AnimatePresence>
          {selected && (
            <Motion.aside
              className="vd-map__preview"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.28 }}
              aria-label={`Preview of ${selected.name}`}
            >
              <button type="button" className="vd-map__preview-close" onClick={() => setSelected(null)} aria-label="Close seller preview">
                <FiX />
              </button>
              <div
                className="vd-map__preview-photo"
                style={{ background: `linear-gradient(135deg, ${selected.gradient[0]}, ${selected.gradient[1]})` }}
              >
                {selected.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}
              </div>
              <h3 className="vd-map__preview-name">
                {selected.name}
                {selected.verified && <FiCheckCircle className="vd-map__preview-verified" aria-label="Verified seller" />}
              </h3>
              <p className="vd-map__preview-loc"><FiMapPin aria-hidden="true" /> {selected.location} warehouse</p>
              <p className="vd-map__preview-loc"><FiClock aria-hidden="true" /> {formatDistance(selected.distance)} · approx {selected.travelTime} drive</p>
              <dl className="vd-map__preview-stats">
                <div><dt>Quality</dt><dd>{selected.quality}</dd></div>
                <div><dt>Stock</dt><dd>{selected.stock} Tons</dd></div>
                <div><dt>Price</dt><dd>{formatPricePerKg(selected.price)}</dd></div>
                <div><dt>Storage</dt><dd>{selected.storageHealth}%</dd></div>
              </dl>
              <button type="button" className="vd-btn vd-btn--primary vd-btn--full">
                <FiSend aria-hidden="true" /> Send Purchase Request
              </button>
            </Motion.aside>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default NearbySellersMap;
