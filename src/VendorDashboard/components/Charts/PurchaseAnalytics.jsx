import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend, AreaChart, Area,
} from 'recharts';
import {
  monthlyPurchases, avgBuyingPrice, supplierDistribution,
} from '../../data/mockData';

const PIE_COLORS = ['#1b4332', '#2d6a4f', '#40916c', '#74c69d', '#b7e4c7'];

const purchaseHistory = monthlyPurchases.map((m, i) => ({
  month: m.month,
  spend: Math.round(m.tons * avgBuyingPrice[i].price * 10) / 10,
}));

const ChartCard = ({ title, subtitle, children, index }) => (
  <Motion.div
    className="vd-chart-card"
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
  >
    <h3 className="vd-chart-card__title">{title}</h3>
    <p className="vd-chart-card__subtitle">{subtitle}</p>
    {children}
  </Motion.div>
);

const axisStyle = { fontSize: 12, fill: '#5c6f64' };

const PurchaseAnalytics = () => (
  <section className="vd-section" aria-labelledby="vd-analytics-title">
    <div className="vd-section__head">
      <div>
        <h2 id="vd-analytics-title" className="vd-section__title">Purchase Analytics</h2>
        <p className="vd-section__subtitle">Your buying activity over the last six months</p>
      </div>
    </div>
    <div className="vd-charts-grid">
      <ChartCard index={0} title="Monthly Purchases" subtitle="Total copra purchased (tons)">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlyPurchases} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,106,79,0.12)" />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v) => [`${v} Tons`, 'Purchased']} />
            <Bar dataKey="tons" fill="#2d6a4f" radius={[6, 6, 0, 0]} animationDuration={1100} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard index={1} title="Average Buying Price" subtitle="₹ per kg, monthly average">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={avgBuyingPrice} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,106,79,0.12)" />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis domain={['dataMin - 4', 'dataMax + 4']} tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v) => [`₹${v}/kg`, 'Avg Price']} />
            <Line type="monotone" dataKey="price" stroke="#40916c" strokeWidth={2.5} dot={{ r: 4, fill: '#2d6a4f' }} animationDuration={1200} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard index={2} title="Supplier Distribution" subtitle="Share of purchases by seller">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={supplierDistribution}
              dataKey="value"
              nameKey="name"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
              animationDuration={1100}
            >
              {supplierDistribution.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v, name) => [`${v}%`, name]} />
            <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: 11 }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard index={3} title="Purchase History" subtitle="Monthly spend (₹ thousands)">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={purchaseHistory} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
            <defs>
              <linearGradient id="vd-spend-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#40916c" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#40916c" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,106,79,0.12)" />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v) => [`₹${v.toLocaleString('en-IN')}K`, 'Spend']} />
            <Area type="monotone" dataKey="spend" stroke="#40916c" strokeWidth={2.5} fill="url(#vd-spend-fill)" animationDuration={1300} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  </section>
);

export default PurchaseAnalytics;
