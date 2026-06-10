import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  const linkStyle = (path) => ({
    textDecoration: 'none',
    color: isActive(path) ? '#00b074' : '#222',
    fontWeight: 600,
    fontSize: '15px',
    padding: '6px 0',
    display: 'block',
  });

  return (
    <>
      <style>{`
  .nav-item-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }
  .nav-label {
    cursor: pointer;
    color: #222;
    font-weight: 600;
    font-size: 15px;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 0;
    user-select: none;
    white-space: nowrap;
    text-decoration: none;
    position: relative;
  }
  .nav-label::after {
    content: '';
    position: absolute;
    bottom: -14px;
    left: 0;
    right: 0;
    height: 14px;
    background: transparent;
  }
  .nav-label:hover {
    color: #00b074;
  }
  .nav-label i {
    font-size: 11px;
    color: #00b074;
  }
  .nav-dropdown {
    display: none;
    position: absolute;
    top: calc(100% + 14px);
    left: 50%;
    transform: translateX(-50%);
    background: #fff;
    box-shadow: 0 8px 24px rgba(0,0,0,0.13);
    border-radius: 8px;
    min-width: 190px;
    z-index: 99999;
    list-style: none;
    margin: 0;
    padding: 8px 0;
  }
  .nav-item-wrap:hover .nav-dropdown {
    display: block;
  }
  .nav-dropdown li a {
    display: block;
    padding: 10px 20px;
    color: #222;
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.2s, background 0.2s;
  }
  .nav-dropdown li a:hover {
    color: #00b074;
    background: #f5f5f5;
  }
  .nav-plain-link {
    text-decoration: none;
    font-weight: 600;
    font-size: 15px;
    padding: 6px 0;
    display: flex;
    align-items: center;
    white-space: nowrap;
    transition: color 0.2s;
  }
  .nav-plain-link:hover {
    color: #00b074 !important;
  }
  .cta-btn {
    background: #00b074;
    border: none;
    border-radius: 6px;
    color: white;
    font-size: 14px;
    font-weight: 700;
    height: 46px;
    padding: 0 22px;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.2s;
  }
  .cta-btn:hover {
    background: #009963;
  }
  .social-link {
    color: rgba(255,255,255,0.75);
    font-size: 14px;
    transition: color 0.2s;
    text-decoration: none;
  }
  .social-link:hover {
    color: #00b074;
  }
`}</style>

      {/* TOP HEADER */}
      <div style={{ background: '#0d4a4a', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container-xxl px-4">
          <div className="d-flex justify-content-between align-items-center py-2">
            <div className="d-flex align-items-center gap-3 text-white" style={{ fontSize: '14px', opacity: 0.85 }}>
              <span><i className="fa-solid fa-location-dot me-1"></i>Jones Street, New York, USA</span>
              <span className="d-none d-md-inline" style={{ opacity: 0.3 }}>|</span>
              <span className="d-none d-md-inline"><i className="fa-solid fa-envelope me-1"></i>Info@example.com</span>
              <span className="d-none d-lg-inline" style={{ opacity: 0.3 }}>|</span>
              <span className="d-none d-lg-inline"><i className="fa-solid fa-phone me-1"></i>+70 264 566 579</span>
            </div>
            <div className="d-flex align-items-center gap-3">
              {['facebook-f', 'linkedin-in', 'twitter', 'instagram'].map((icon) => (
                <a key={icon} href="#" className="social-link">
                  <i className={`fa-brands fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <div style={{ background: '#0d4a4a', position: 'sticky', top: 0, zIndex: 1000, padding: '12px 0' }}>
        <div className="container-xxl px-4">
          <div className="bg-white rounded-3 px-4 py-2"
            style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)', position: 'relative' }}>

            <div className="d-flex justify-content-between align-items-center">

              {/* Logo */}
              <Link to="/">
                <img src="/Images/site-logo.jpg" alt="logo" style={{ height: '40px', objectFit: 'contain' }} />
              </Link>

              {/* Mobile Toggle */}
              <button
                className="d-lg-none border-0 bg-transparent p-0"
                onClick={() => setNavOpen(!navOpen)}
                style={{ fontSize: '22px', color: '#222' }}
              >
                <i className={`fa-solid ${navOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
              </button>

              {/* Desktop Nav */}
              <ul className="d-none d-lg-flex align-items-center justify-content-center gap-4 mb-0 ps-0 list-unstyled flex-grow-1 mx-3">

                {/* Home */}
                <li className="nav-item-wrap">
                  <span className="nav-label">
                    Home <i className="fa-solid fa-chevron-down"></i>
                  </span>
                  <ul className="nav-dropdown">
                    <li><Link to="/">Home One</Link></li>
                  </ul>
                </li>

                {/* About */}
                <li>
                  <Link to="/about" className="nav-plain-link"
                    style={{ color: isActive('/about') ? '#00b074' : '#222' }}>
                    About
                  </Link>
                </li>

                {/* Services */}
                <li className="nav-item-wrap">
                  <span className="nav-label">
                    Services <i className="fa-solid fa-chevron-down"></i>
                  </span>
                  <ul className="nav-dropdown">
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/service-details">Service Details</Link></li>
                  </ul>
                </li>

                {/* Pages */}
                <li className="nav-item-wrap">
                  <span className="nav-label">
                    Pages <i className="fa-solid fa-chevron-down"></i>
                  </span>
                  <ul className="nav-dropdown">
                    <li><Link to="/team">Team</Link></li>
                    <li><Link to="/team-details">Team Details</Link></li>
                    <li><Link to="/project">Project</Link></li>
                    <li><Link to="/project-details">Project Details</Link></li>
                    <li><Link to="/testimonials">Testimonials</Link></li>
                    <li><Link to="/price-plan">Price Plan</Link></li>
                    <li><Link to="/faq">FAQ</Link></li>
                  </ul>
                </li>

                {/* Blog */}
                <li className="nav-item-wrap">
                  <span className="nav-label">
                    Blog <i className="fa-solid fa-chevron-down"></i>
                  </span>
                  <ul className="nav-dropdown">
                    <li><Link to="/blog">Blog</Link></li>
                    <li><Link to="/blog-details">Blog Details</Link></li>
                  </ul>
                </li>

                {/* Contact */}
                <li>
                  <Link to="/contact" className="nav-plain-link"
                    style={{ color: isActive('/contact') ? '#00b074' : '#222' }}>
                    Contact
                  </Link>
                </li>

              </ul>

              {/* CTA */}
              <button className="cta-btn d-none d-lg-block">
                Get A Free Quote
              </button>

            </div>

            {/* Mobile Menu */}
            {navOpen && (
              <ul className="d-lg-none list-unstyled ps-0 mt-3 mb-2"
                style={{ borderTop: '1px solid #f0f0f0', paddingTop: '12px' }}>
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About', path: '/about' },
                  { label: 'Services', path: '/services' },
                  { label: 'Pages', path: '/team' },
                  { label: 'Blog', path: '/blog' },
                  { label: 'Contact', path: '/contact' },
                ].map(item => (
                  <li key={item.path} className="py-2" style={{ borderBottom: '1px solid #f5f5f5' }}>
                    <Link to={item.path} style={linkStyle(item.path)}>{item.label}</Link>
                  </li>
                ))}
                <li className="pt-3">
                  <button className="cta-btn w-100">Get A Free Quote</button>
                </li>
              </ul>
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default Header;