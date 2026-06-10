import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{ background: '#0d4a4a' }}>
      <div className="container-xxl px-4 px-lg-5">

        {/* Main Footer */}
        <div className="row py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>

          {/* Brand */}
          <div className="col-12 col-md-6 col-lg-4 mb-4 mb-lg-0">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img src="/Images/site-logo.jpg" alt="logo"
                style={{ width: '40px', filter: 'brightness(0) invert(1)' }} />
              <span style={{ color: 'white', fontSize: '22px', fontWeight: 800 }}>Itco</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px', lineHeight: 1.9 }}>
              Mauris ut enim sit amet lacus ornare ullamcorper. Praesent placerat neque purus rhoncus tincidunt odio ultrices. Sed odio feugiat feugiat felis.
            </p>
            <div className="d-flex gap-2 mt-3">
              {['facebook-f', 'linkedin-in', 'twitter', 'instagram'].map((icon) => (
                <a key={icon} href="#" className="footer-social-icon">
                  <i className={`fa-brands fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Our Services */}
          <div className="col-6 col-md-3 col-lg-2 mb-4 mb-lg-0">
            <h3 style={{ color: 'white', fontSize: '17px', fontWeight: 700, marginBottom: '20px' }}>Our Services</h3>
            <ul className="list-unstyled ps-0 d-flex flex-column gap-2">
              {['Tech Solutions', 'Digital Marketing', 'Web Development', 'IT Consulting', 'Data Analytics'].map((item) => (
                <li key={item}>
                  <a href="#" className="footer-link">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-6 col-md-3 col-lg-2 mb-4 mb-lg-0">
            <h3 style={{ color: 'white', fontSize: '17px', fontWeight: 700, marginBottom: '20px' }}>Useful Links</h3>
            <ul className="list-unstyled ps-0 d-flex flex-column gap-2">
              <li><a href="#" className="footer-link">What We Do</a></li>
              <li><Link to="/team" className="footer-link">Our Team</Link></li>
              <li><Link to="/project" className="footer-link">Our Projects</Link></li>
              <li><Link to="/faq" className="footer-link">Faq Ask</Link></li>
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link to="/blog" className="footer-link">Blog</Link></li>
            </ul>
          </div>

          {/* Recent Post */}
          <div className="col-12 col-md-6 col-lg-4">
            <h3 style={{ color: 'white', fontSize: '17px', fontWeight: 700, marginBottom: '20px' }}>Recent Post</h3>
            {[
              { img: 'blog-s2.jpg', text: 'Efficiency redefined through technology.' },
              { img: 'blog-s3.jpg', text: 'IT Solution for your Company.' },
            ].map((post, i) => (
              <div key={i} className="d-flex gap-3 align-items-start mb-3">
                <img src={`/Images/${post.img}`} alt={`post${i + 1}`}
                  style={{ width: '72px', height: '60px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }} />
                <div>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', display: 'block', marginBottom: '6px' }}>
                    <i className="fa-regular fa-calendar me-1"></i> Dec 27, 2023
                  </span>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', lineHeight: 1.5, fontWeight: 600, margin: 0 }}>
                    {post.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="text-center py-4" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>
          <p className="mb-0">© <span style={{ color: '#00b074' }}>Qubohub</span> 2024. All Rights Reserved</p>
        </div>

      </div>

      <style>{`
        .footer-social-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 14px;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .footer-social-icon:hover {
          background: #00b074;
          border-color: #00b074;
          color: white;
        }
        .footer-link {
          color: rgba(255,255,255,0.65);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }
        .footer-link:hover {
          color: #00b074;
        }
      `}</style>
    </footer>
  );
}

export default Footer;