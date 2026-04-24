import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import './Layout.css';
import { Gamepad2 } from 'lucide-react';

const Layout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Timeout ensures DOM has painted the new route before scrolling
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      // Also try scrolling document body and documentElement just in case
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    }, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <header className="navbar">
        <div className="logo">
          <Gamepad2 size={32} />
          <span>GameTheory</span>
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/learn">Learn</Link>
          <Link to="/play">Play</Link>
          <Link to="/analyse">Analyse</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2025 Game Theory Hub. Learn, Play, Analyse.</p>
      </footer>
    </div>
  );
};

export default Layout;
