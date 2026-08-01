import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FiTruck, FiFileText, FiCalendar, FiCreditCard } from 'react-icons/fi';
import { orders } from '../../data/mockData';
import { formatINR, formatPricePerKg } from '../../utils/format';

const STATUS_CLASS = {
  'In Transit': 'transit',
  Confirmed: 'confirmed',
  'Awaiting Pickup': 'awaiting',
  Completed: 'completed',
};

const OrderCard = ({ order, index }) => (
  <Motion.article
    className="vd-order"
    initial={{ opacity: 0, x: -24 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.4, delay: index * 0.07 }}
    aria-label={`Order ${order.id}`}
  >
    <div className="vd-order__main">
      <div className="vd-order__id-block">
        <span className="vd-order__id">{order.id}</span>
        <span className={`vd-order__status vd-order__status--${STATUS_CLASS[order.status]}`}>{order.status}</span>
      </div>
      <div className="vd-order__details">
        <h3 className="vd-order__product">{order.product}</h3>
        <p className="vd-order__seller">{order.seller}</p>
      </div>
      <dl className="vd-order__facts">
        <div><dt>Quantity</dt><dd>{order.quantity} Tons</dd></div>
        <div><dt>Rate</dt><dd>{formatPricePerKg(order.price)}</dd></div>
        <div><dt>Total</dt><dd>{formatINR(order.total)}</dd></div>
        <div>
          <dt><FiCalendar aria-hidden="true" /> Pickup</dt>
          <dd>{order.pickupDate}</dd>
        </div>
        <div>
          <dt><FiCreditCard aria-hidden="true" /> Payment</dt>
          <dd className={`vd-order__payment vd-order__payment--${order.paymentStatus === 'Paid' ? 'paid' : order.paymentStatus === 'Pending' ? 'pending' : 'advance'}`}>
            {order.paymentStatus}
          </dd>
        </div>
      </dl>
    </div>
    <div className="vd-order__actions">
      <button type="button" className="vd-btn vd-btn--primary"><FiTruck aria-hidden="true" /> Track Order</button>
      <button type="button" className="vd-btn vd-btn--ghost"><FiFileText aria-hidden="true" /> View Invoice</button>
    </div>
  </Motion.article>
);

const RecentOrders = () => (
  <section className="vd-section" aria-labelledby="vd-orders-title">
    <div className="vd-section__head">
      <div>
        <h2 id="vd-orders-title" className="vd-section__title">Recent Orders</h2>
        <p className="vd-section__subtitle">4 active orders · 38 completed this season</p>
      </div>
      <button type="button" className="vd-btn vd-btn--outline">View All Orders</button>
    </div>
    <div className="vd-orders-list">
      {orders.map((order, i) => (
        <OrderCard key={order.id} order={order} index={i} />
      ))}
    </div>
  </section>
);

export default RecentOrders;
