import { Link } from "react-router-dom";

function SocialIcons() {
  return (
    <div className="footer-social-icons" aria-label="Social media">
      <span className="footer-social-icon instagram-icon" aria-label="Instagram">
        <svg viewBox="0 0 24 24">
          <defs>
            <linearGradient id="footerInstagramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFDC80" />
              <stop offset="50%" stopColor="#F77737" />
              <stop offset="100%" stopColor="#C13584" />
            </linearGradient>
          </defs>

          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="url(#footerInstagramGradient)"
            strokeWidth="2"
          />

          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="#E1306C"
            strokeWidth="2"
          />

          <circle cx="18" cy="6" r="1.2" fill="#F77737" />
        </svg>
      </span>

      <span className="footer-social-icon facebook-icon" aria-label="Facebook">
        <svg viewBox="0 0 24 24">
          <path
            d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5C17.3 1.3 16.3 1.2 15 1.2c-3.2 0-5 1.9-5 5.3V9H7v4h3v8"
            fill="#1877F2"
            stroke="#1877F2"
            strokeWidth="1"
          />
        </svg>
      </span>

      <span className="footer-social-icon x-icon" aria-label="X">
        <svg viewBox="0 0 24 24">
          <path d="M4 3h4.5L20 21h-4.5L4 3Z" fill="#FFFFFF" />
          <path d="M20 3 4 21" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      </span>

      <span className="footer-social-icon threads-icon" aria-label="Threads">
        <svg viewBox="0 0 24 24">
          <path
            d="M12 21c-5.2 0-8.5-3.6-8.5-9s3.3-9 8.5-9c4.8 0 8 2.9 8.5 7.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 16c-2.5 0-4-1.4-4-3.4 0-2 1.5-3.4 4-3.4 3.7 0 5.5 2.3 5.5 5.1 0 2.7-2 4.7-5 4.7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 9.2c3.8 0 6.8 1.6 8.5 4.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="logo">
            KOVAI<span>CARS.</span>
            <small>PREMIUM AUTOMOBILES</small>
          </Link>

          <p>
            Discover automobiles and find a drive
            that matches your lifestyle.
          </p>

          <SocialIcons />
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/buy-cars">Buy Cars</Link>
          <Link to="/sell-car">Sell Your Car</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/services">Our Services</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/login">Customer Login</Link>
        </div>

        <div className="footer-links footer-location">
          <h4>Our Location</h4>

          <p>Coimbatore, Tamil Nadu</p>
          <p>India</p>

          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7831.877904298575!2d76.98435900000001!3d11.043204!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8fca8ea954ccd%3A0x6d79791fad302083!2sTrend%20Code%20Technology!5e0!3m2!1sen!2sin!4v1796711867835!5m2!1sen!2sin"
              title="Trend Code Technology Location - Google Maps"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Kovai Cars. All Rights Reserved.</p>
        <p>Designed for a Better Driving Experience.</p>
      </div>
    </footer>
  );
}

export default Footer;