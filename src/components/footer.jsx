import { Link } from "react-router-dom";

function FooterSocialIcons() {
  return (
    <div className="footer-social-icons">
      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="social-instagram"
      >
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="icon-fill" />
        </svg>
      </a>

      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="social-facebook"
      >
        <svg viewBox="0 0 24 24">
          <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.7V1.4C17 1.2 15.9 1 14.6 1 11.4 1 9.5 2.9 9.5 6.4V9H6v4h3.5v8H14z" />
        </svg>
      </a>

      <a
        href="https://www.youtube.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className="social-youtube"
      >
        <svg viewBox="0 0 24 24">
          <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5zM9.8 15.4V8.6l5.9 3.4z" />
        </svg>
      </a>

      <a
        href="https://x.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="X"
        className="social-x"
      >
        <svg viewBox="0 0 24 24">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2zM17.8 19.8h1.7L7.1 4.1H5.3z" />
        </svg>
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <Link to="/" className="footer-logo-link">
            <img
              src="/images/kovai-cars-logo.png"
              alt="Kovai Cars Premium Automobiles"
              className="footer-logo-image"
            />
          </Link>

          <p>
            Discover automobiles and find a drive
            that matches your lifestyle.
          </p>

          <FooterSocialIcons />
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
              title="Kovai Cars Location"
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