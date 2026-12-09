import { NavLink, Link } from "react-router-dom";
import "../styles/Navbar.css";

function SocialIcons() {
  return (
    <div className="nav-social-icons" aria-label="Social media">
      {/* Instagram */}
      <span className="social-icon instagram" aria-label="Instagram">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" className="icon-fill" />
        </svg>
      </span>

      {/* Facebook */}
      <span className="social-icon facebook" aria-label="Facebook">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5C17.3 1.3 16.3 1.2 15 1.2c-3.2 0-5 1.9-5 5.3V9H7v4h3v8" />
        </svg>
      </span>

      {/* X */}
      <span className="social-icon x-twitter" aria-label="X">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 3h4.5L20 21h-4.5L4 3Z" />
          <path d="M20 3 4 21" />
        </svg>
      </span>

      {/* Threads */}
      <span className="social-icon threads" aria-label="Threads">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21c-5.2 0-8.5-3.6-8.5-9s3.3-9 8.5-9c4.8 0 8 2.9 8.5 7.2" />
          <path d="M12 16c-2.5 0-4-1.4-4-3.4 0-2 1.5-3.4 4-3.4 3.7 0 5.5 2.3 5.5 5.1 0 2.7-2 4.7-5 4.7" />
          <path d="M12 9.2c3.8 0 6.8 1.6 8.5 4.5" />
        </svg>
      </span>
    </div>
  );
}

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo" aria-label="Kovai Cars Home">
        <img
          src="/images/kovai-cars-logo.png"
          alt="Kovai Cars - Premium Automobiles"
          className="logo-image"
        />
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/buy-cars">Buy Cars</NavLink>
        <NavLink to="/sell-car">Sell Your Car</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <div className="nav-actions">
        <SocialIcons />

        <Link to="/login" className="login-btn">
          Login <span>↗</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;