import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar, { ProjectIcon } from './components/Sidebar';
import AlertsPage from './pages/AlertsPage';
import CraneDetailsPage from './pages/CraneDetailsPage';
import DashboardPage from './pages/DashboardPage';
import EnergyUsagePage from './pages/EnergyUsagePage';
import FuelUsagePage from './pages/FuelUsagePage';
import LandingPage from './pages/LandingPage';

function AppLayout() {
  const location = useLocation();
  const [headerVisible, setHeaderVisible] = useState(true);
  const [footerVisible, setFooterVisible] = useState(true);
  const inactivityTimeoutRef = useRef(null);
  const showSidebar = !(location.pathname === '/' || location.pathname.startsWith('/cranes'));

  useEffect(() => {
    const resetAutoHide = () => {
      setHeaderVisible(true);
      setFooterVisible(true);

      if (inactivityTimeoutRef.current) {
        window.clearTimeout(inactivityTimeoutRef.current);
      }

      inactivityTimeoutRef.current = window.setTimeout(() => {
        setHeaderVisible(false);
        setFooterVisible(false);
      }, 3500);
    };

    const activityEvents = ['mousemove', 'mousedown', 'touchstart', 'keydown', 'scroll'];

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, resetAutoHide, { passive: true });
    });

    resetAutoHide();

    return () => {
      if (inactivityTimeoutRef.current) {
        window.clearTimeout(inactivityTimeoutRef.current);
      }

      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, resetAutoHide);
      });
    };
  }, []);

  return (
    <div className="app-shell">
      {showSidebar && <Sidebar />}

      <div className="main-panel main-panel--full-width">
        <header className={`site-header ${headerVisible ? 'site-header--visible' : 'site-header--hidden'}`}>
          <div className="site-header__brand">
            <span className="site-header__logo"><ProjectIcon size={25} /></span>
            <div>
              <p className="site-header__eyebrow">Remote Check of Fuel & Energy Usage in Crane</p>
              <h1>Crane monitoring</h1>
            </div>
          </div>
        </header>

        <main className="content-area">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/cranes/:category" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/fuel-usage" element={<FuelUsagePage />} />
            <Route path="/energy-usage" element={<EnergyUsagePage />} />
            <Route path="/alerts" element={<AlertsPage />} />
            <Route path="/crane-details" element={<CraneDetailsPage />} />
          </Routes>
        </main>

        <footer className={`site-footer ${footerVisible ? 'site-footer--visible' : 'site-footer--hidden'}`}>
          <div className="site-footer__group">
            <strong>Remote Crane Monitor</strong>
            <span>Monitoring live site performance</span>
          </div>

          <div className="site-footer__links">
            <span>Operations</span>
            <span>Maintenance</span>
            <span>Safety</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
