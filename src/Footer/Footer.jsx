import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company Info */}
        <section className="footer-section">
          <h2>Skyline Bussiness Solutions</h2>
          <p>
            Professional IT services including web development, SEO, digital marketing,
            branding, and software solutions to help businesses grow online.
          </p>
        </section>

        {/* Quick Links */}
        <nav className="footer-section" aria-label="Quick Links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* Services */}
        <nav className="footer-section" aria-label="Our Services">
          <h3>Services</h3>
          <ul>
            <li><Link to="/seo-services">SEO</Link></li>
            <li><Link to="/social-media-management">Social Media Marketing</Link></li>
            <li><Link to="/content-writing">Content Writing</Link></li>
            <li><Link to="/video-editing">Video Editing</Link></li>
            <li><Link to="/online-branding">Online Branding</Link></li>
            <li><Link to="/performance-marketing">Performance Marketing</Link></li>
            <li><Link to="/product-photography">Product Shoot</Link></li>
          </ul>
        </nav>

        {/* Contact Info */}
        <section className="footer-section">
          <h3>Contact Us</h3>
          <address>
            <p><strong>Phone:</strong> <a href="tel:+919630085601">+91 96300 85601</a></p>
            <p><strong>Email:</strong> <a href="mailto:skylinebussinesssolutions@gmail.com">skylinebussinesssolutions@gmail.com</a></p>
            <p>
              <strong>Address:</strong><br />
              Livewire Building, 2nd Floor<br />
              Near Bharat Petroleum<br />
              Bombay Hospital Area
            </p>
          </address>
        </section>

        {/* Social Media Links */}
        <section className="footer-section">
          <h3>Follow Us</h3>
          <ul className="social-links">
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61587286806207"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/skylinebussinesssolutions?igsh=MWwzNHFvMGI3Z2ptZA%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram page"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Twitter page"
              >
                Twitter
              </a>
            </li>
            <li>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our X page"
              >
                X
              </a>
            </li>
          </ul>
        </section>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 Skyline Business Solutions. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;