import React, { useEffect } from 'react';
import TopNav from './components/TopNav';
import WelcomeHeader from './components/WelcomeHeader';
import OverviewCards from './components/OverviewCards/OverviewCards';
import RecommendedSellers from './components/SellerCards/RecommendedSellers';
import NearbySellersMap from './components/Map/NearbySellersMap';
import MarketplacePreview from './components/MarketplacePreview/MarketplacePreview';
import RecentOrders from './components/Orders/RecentOrders';
import MarketPriceOverview from './components/MarketPriceOverview';
import PurchaseAnalytics from './components/Charts/PurchaseAnalytics';
import NotificationsPanel from './components/Notifications/NotificationsPanel';
import QuickActions from './components/QuickActions';
import RightSidebar from './components/RightSidebar';
import './VendorDashboard.css';

const VendorDashboard = () => {
  useEffect(() => {
    document.title = 'Vendor Dashboard — CopraSense';
  }, []);

  return (
    <div className="vd">
      <TopNav />
      <main id="vd-main" className="vd-main">
        <WelcomeHeader />
        <QuickActions />
        <div className="vd-layout">
          <div className="vd-layout__content">
            <OverviewCards />
            <RecommendedSellers />
            <NearbySellersMap />
            <MarketplacePreview />
            <RecentOrders />
            <MarketPriceOverview />
            <PurchaseAnalytics />
            <NotificationsPanel />
          </div>
          <RightSidebar />
        </div>
      </main>
      <footer className="vd-footer">
        <p>CopraSense Vendor Portal · Connecting vendors with quality copra warehouses across Tamil Nadu</p>
      </footer>
    </div>
  );
};

export default VendorDashboard;
