import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { cartCount } = useCart();
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // 'home' or 'products' — only meaningful while on the "/" route.
  const [homeSection, setHomeSection] = useState('home');

  const isCustomDesign = location.pathname === '/custom-design';
  const isHome = location.pathname === '/' && homeSection === 'home';
  const isProducts = location.pathname === '/' && homeSection === 'products';

  // Scroll-spy: watch the #products section and flip the active nav item
  // depending on whether it's the one currently in view. Runs only on "/".
  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const productsEl = document.getElementById('products');
    if (!productsEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setHomeSection(entry.isIntersecting ? 'products' : 'home'),
      { rootMargin: '-40% 0px -55% 0px' } // triggers once the section is roughly centered
    );
    observer.observe(productsEl);
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleAuthClick = (e) => {
    if (isLoggedIn) {
      e.preventDefault();
      logout();
      alert('Logged out successfully!');
      navigate('/');
    }
  };

  return (
    <header className="main-header">
      <div className="container">
        <nav className="nav-bar">
          <Link to="/" className="logo">FrameAura</Link>
          <ul className="nav-links">
            <li><Link to="/" className={isHome ? 'active-page' : ''}>Home</Link></li>
            <li><Link to="/#products" className={isProducts ? 'active-page' : ''}>Products</Link></li>
            <li><Link to="/custom-design" className={isCustomDesign ? 'active-page' : ''}>Custom Design</Link></li>
          </ul>
          <div className="nav-right">
            <div className="cart-icon" onClick={() => navigate('/cart')}>
              <i className="fas fa-shopping-cart"></i>
              <span id="cart-count" style={{ display: cartCount > 0 ? 'inline' : 'none' }}>{cartCount}</span>
            </div>
            <Link to={isLoggedIn ? '#' : '/login'} className="nav-login-btn" onClick={handleAuthClick}>
              {isLoggedIn ? 'Logout' : 'Login'}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
