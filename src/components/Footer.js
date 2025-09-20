import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer-modern">
      <div className="container">
        {/* Main Footer Content */}
        <div className="row g-5 align-items-start">
          {/* Brand Section */}
          <div className="col-12 col-lg-4">
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <div className="logo-container">
                  <i className="bi bi-film"></i>
                  <span>ReelEscape</span>
                </div>
              </Link>
              <p className="footer-description">
                Your ultimate streaming destination for movies, series, trailers, and personalized recommendations.
              </p>
              <div className="social-links">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="mailto:contact@reelescape.example" className="social-link" aria-label="Email">
                  <i className="bi bi-envelope-fill"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-6 col-md-3 col-lg-2">
            <div className="footer-section">
              <h6 className="footer-title">Browse</h6>
              <ul className="footer-links">
                <li><Link to="/" className="footer-link">Home</Link></li>
                <li><Link to="/series" className="footer-link">Series</Link></li>
                <li><Link to="/films" className="footer-link">Films</Link></li>
                <li><Link to="/new-popular" className="footer-link">New & Popular</Link></li>
                <li><Link to="/my-list" className="footer-link">My List</Link></li>
              </ul>
            </div>
          </div>

          {/* Support Links */}
          <div className="col-6 col-md-3 col-lg-2">
            <div className="footer-section">
              <h6 className="footer-title">Support</h6>
              <ul className="footer-links">
                <li><a href="#" className="footer-link">Help Center</a></li>
                <li><a href="#" className="footer-link">Contact Us</a></li>
                <li><a href="#" className="footer-link">FAQ</a></li>
                <li><a href="#" className="footer-link">System Status</a></li>
                <li><a href="#" className="footer-link">Feedback</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="footer-section">
              <h6 className="footer-title">Stay Updated</h6>
              <p className="newsletter-description">
                Get the latest movie releases, series updates, and exclusive recommendations delivered to your inbox.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <div className="newsletter-input-group">
                  <input 
                    type="email" 
                    className="newsletter-input" 
                    placeholder="Enter your email address" 
                    required 
                  />
                  <button className="newsletter-button" type="submit">
                    <i className="bi bi-send-fill"></i>
                    <span>Subscribe</span>
                  </button>
                </div>
                <p className="newsletter-disclaimer">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <div className="copyright">
              © {new Date().getFullYear()} ReelEscape. All rights reserved.
            </div>
            <div className="legal-links">
              <a href="#" className="legal-link">Privacy Policy</a>
              <a href="#" className="legal-link">Terms of Service</a>
              <a href="#" className="legal-link">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


