import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiMapPin, FiStar, FiCheckCircle, FiEye, FiPackage, FiSend, FiThermometer,
} from 'react-icons/fi';
import { sellers } from '../../data/mockData';
import { sortSellers } from '../../utils/sortSellers';
import { formatDistance, formatPricePerKg } from '../../utils/format';

const QualityBadge = ({ quality }) => (
  <span className={`vd-quality vd-quality--${quality.replace(/\s/g, '').toLowerCase()}`}>
    {quality}
  </span>
);

const SellerCard = ({ seller, index }) => (
  <Motion.article
    className="vd-seller-card"
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
    aria-label={`Seller ${seller.name}`}
  >
    <div
      className="vd-seller-card__photo"
      style={{ background: `linear-gradient(135deg, ${seller.gradient[0]}, ${seller.gradient[1]})` }}
    >
      <span className="vd-seller-card__initials" aria-hidden="true">
        {seller.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}
      </span>
      {seller.verified && (
        <span className="vd-seller-card__verified">
          <FiCheckCircle aria-hidden="true" /> Verified
        </span>
      )}
      <span className="vd-seller-card__distance">
        <FiMapPin aria-hidden="true" /> {formatDistance(seller.distance)} · {seller.travelTime}
      </span>
    </div>

    <div className="vd-seller-card__body">
      <div className="vd-seller-card__head">
        <div>
          <h3 className="vd-seller-card__name">{seller.name}</h3>
          <p className="vd-seller-card__location"><FiMapPin aria-hidden="true" /> {seller.location}</p>
        </div>
        <span className="vd-seller-card__rating" aria-label={`Rated ${seller.rating} out of 5 from ${seller.reviews} reviews`}>
          <FiStar aria-hidden="true" /> {seller.rating}
          <small>({seller.reviews})</small>
        </span>
      </div>

      <div className="vd-seller-card__stats">
        <div>
          <span className="vd-seller-card__stat-label">Price</span>
          <span className="vd-seller-card__stat-value">{formatPricePerKg(seller.price)}</span>
        </div>
        <div>
          <span className="vd-seller-card__stat-label">Quality</span>
          <QualityBadge quality={seller.quality} />
        </div>
        <div>
          <span className="vd-seller-card__stat-label">Stock</span>
          <span className="vd-seller-card__stat-value">{seller.stock} T</span>
        </div>
      </div>

      <div className="vd-seller-card__health">
        <span className="vd-seller-card__health-label">
          <FiThermometer aria-hidden="true" /> Storage Health
        </span>
        <div className="vd-seller-card__health-bar" role="meter" aria-valuenow={seller.storageHealth} aria-valuemin={0} aria-valuemax={100} aria-label="Storage health">
          <Motion.span
            initial={{ width: 0 }}
            whileInView={{ width: `${seller.storageHealth}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
          />
        </div>
        <span className="vd-seller-card__health-value">{seller.storageHealth}%</span>
      </div>

      <div className="vd-seller-card__actions">
        <button type="button" className="vd-btn vd-btn--ghost"><FiEye aria-hidden="true" /> Profile</button>
        <button type="button" className="vd-btn vd-btn--ghost"><FiPackage aria-hidden="true" /> Products</button>
        <button type="button" className="vd-btn vd-btn--primary"><FiSend aria-hidden="true" /> Send Request</button>
      </div>
    </div>
  </Motion.article>
);

const RecommendedSellers = () => {
  const sorted = sortSellers(sellers);
  return (
    <section className="vd-section" aria-labelledby="vd-sellers-title">
      <div className="vd-section__head">
        <div>
          <h2 id="vd-sellers-title" className="vd-section__title">Recommended Sellers</h2>
          <p className="vd-section__subtitle">Ranked by distance, quality and price — refreshed 10 minutes ago</p>
        </div>
        <button type="button" className="vd-btn vd-btn--outline">View All 48 Sellers</button>
      </div>
      <div className="vd-sellers-grid">
        {sorted.map((seller, i) => (
          <SellerCard key={seller.id} seller={seller} index={i} />
        ))}
      </div>
    </section>
  );
};

export default RecommendedSellers;
