import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar, { ProjectIcon } from './components/Sidebar';
import { Menu as MenuIcon, X } from 'lucide-react';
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
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const inactivityTimeoutRef = useRef(null);
  const showSidebar = !(location.pathname === '/' || location.pathname.startsWith('/cranes'));

  useEffect(() => {
    if (!mobileSidebarOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileSidebarOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileSidebarOpen]);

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
      {showSidebar && (
        <>
          <Sidebar isMobileOpen={mobileSidebarOpen} onNavigate={() => setMobileSidebarOpen(false)} />
          <button
            type="button"
            className={`mobile-sidebar-backdrop ${mobileSidebarOpen ? 'mobile-sidebar-backdrop--visible' : ''}`}
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close menu"
            tabIndex={mobileSidebarOpen ? 0 : -1}
          />
        </>
      )}

      <div className="main-panel main-panel--full-width">
        {showSidebar && (
          <div className="mobile-toolbar">
            <span className="mobile-toolbar__logo"><ProjectIcon size={21} /></span>
            <button
              type="button"
              className="mobile-toolbar__menu"
              onClick={() => setMobileSidebarOpen((previousValue) => !previousValue)}
              aria-expanded={mobileSidebarOpen}
              aria-controls="main-navigation"
            >
              {mobileSidebarOpen ? <X size={18} aria-hidden="true" /> : <MenuIcon size={18} aria-hidden="true" />}
              <span>Menu</span>
            </button>
          </div>
        )}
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
