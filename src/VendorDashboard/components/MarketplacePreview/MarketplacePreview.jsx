import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiMapPin, FiHeart, FiEye, FiShoppingCart, FiCheckCircle, FiActivity,
} from 'react-icons/fi';
import { products } from '../../data/mockData';
import { formatDistance, formatPricePerKg } from '../../utils/format';

const ProductVisual = ({ product }) => (
  <div className="vd-product__image-wrap">
    <div
      className="vd-product__image"
      style={{
        background: `radial-gradient(circle at 30% 30%, hsl(${product.hue} 48% 72%), hsl(${product.hue} 42% 46%))`,
      }}
      role="img"
      aria-label={`${product.name} product photo`}
    >
      <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true">
        <ellipse cx="40" cy="44" rx="26" ry="22" fill="#fff7ed" opacity="0.92" />
        <ellipse cx="40" cy="44" rx="26" ry="22" fill="none" stroke="#7c4a1e" strokeWidth="3.5" />
        <path d="M22 34 Q40 22 58 34" fill="none" stroke="#a16232" strokeWidth="2.5" opacity="0.7" />
        <circle cx="33" cy="44" r="2.2" fill="#d9b28c" />
        <circle cx="47" cy="49" r="1.8" fill="#d9b28c" />
      </svg>
    </div>
    <span className={`vd-quality vd-quality--${product.quality.replace(/\s/g, '').toLowerCase()} vd-product__quality`}>
      {product.quality}
    </span>
    <button type="button" className="vd-product__wishlist" aria-label={`Add ${product.name} to wishlist`}>
      <FiHeart aria-hidden="true" />
    </button>
  </div>
);

const ProductCard = ({ product, index }) => (
  <Motion.article
    className="vd-product"
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.45, delay: (index % 5) * 0.06 }}
    aria-label={product.name}
  >
    <ProductVisual product={product} />
    <div className="vd-product__body">
      <h3 className="vd-product__name">{product.name}</h3>
      <p className="vd-product__seller">
        {product.seller}
        {product.verified && <FiCheckCircle className="vd-product__verified" aria-label="Verified seller" />}
      </p>
      <div className="vd-product__meta">
        <span><FiMapPin aria-hidden="true" /> {formatDistance(product.distance)}</span>
        <span><FiActivity aria-hidden="true" /> Warehouse {product.warehouseHealth}%</span>
      </div>
      <div className="vd-product__footer">
        <div>
          <span className="vd-product__price">{formatPricePerKg(product.price)}</span>
          <span className="vd-product__qty">{product.quantity} Tons available</span>
        </div>
      </div>
      <div className="vd-product__actions">
        <button type="button" className="vd-btn vd-btn--ghost" aria-label={`View details of ${product.name}`}>
          <FiEye aria-hidden="true" /> Details
        </button>
        <button type="button" className="vd-btn vd-btn--primary" aria-label={`Request purchase of ${product.name}`}>
          <FiShoppingCart aria-hidden="true" /> Request
        </button>
      </div>
    </div>
  </Motion.article>
);

const MarketplacePreview = () => (
  <section className="vd-section" aria-labelledby="vd-marketplace-title">
    <div className="vd-section__head">
      <div>
        <h2 id="vd-marketplace-title" className="vd-section__title">Marketplace</h2>
        <p className="vd-section__subtitle">126 live copra listings from verified warehouses near you</p>
      </div>
      <button type="button" className="vd-btn vd-btn--outline">Browse Full Marketplace</button>
    </div>
    <div className="vd-products-grid">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  </section>
);

export default MarketplacePreview;
