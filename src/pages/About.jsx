import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';

function About() {
  return (
    <>
      <Header />
      <PageHero title="About" />

      {/* ABOUT SECTION */}
      <div className="about-section">
        <div className="second-container">
          <img src="/Images/blog-f1big.webp" alt="about-main" className="img-1" />
          <img src="/Images/about02.jpg" alt="about-small" className="img-2" />
        </div>
        <div className="about-content">
          <p className="about-title">About Your Company</p>
          <h1>We Execute Our Ideas<br />From The Start to Finish</h1>
          <p className="about-text">Solve Business Problems And Automate Workflows With Artificial Intelligence-Based Solutions.</p>
          <div className="about-points">
            <p><i className="fa-solid fa-square-check"></i> Development of Financial Models</p>
            <p><i className="fa-solid fa-square-check"></i> Nifty team is a diverse network of consultants</p>
            <p><i className="fa-solid fa-square-check"></i> Industry professionals with a global mindset</p>
          </div>
          <button className="read-more-btn">Read More</button>
        </div>
      </div>

      {/* BUSINESS PROCESS */}
      <div className="business">
        <div className="business-process">
          <p className="section-tag">Business Process</p>
          <h1 className="section-heading">Easy Way Build Success<br />your Business Plan</h1>
          <p className="section-sub">Solve Business Problems And Automate Workflows With Artificial Intelligence-Based Solutions. Unlock The Hidden Power Of The Data You Already Have And Hand.</p>
          <div className="progress-section">
            {[
              { label: 'Productivity', val: 80 },
              { label: 'Digital Marketing', val: 75 },
              { label: 'Technology', val: 90 },
            ].map((p) => (
              <div className="progress-item" key={p.label}>
                <div className="progress-label">
                  <span>{p.label}</span>
                  <span className="badge-dark">{p.val}%</span>
                </div>
                <div className="progress-bar-custom">
                  <div className="progress-fill" style={{ width: `${p.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="image-business">
          <img src="/Images/about03.jpg" alt="business" />
        </div>
      </div>

      {/* STATS */}
      <div className="review">
        {[
          { icon: 'fa-users', val: '200+', label: 'Team Member' },
          { icon: 'fa-handshake', val: '25K+', label: 'Complete Project' },
          { icon: 'fa-star', val: '18K+', label: 'Client Review' },
        ].map((s, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-icon"><i className={`fa-solid ${s.icon}`}></i></div>
            <div className="stat-divider"></div>
            <div className="stat-text">
              <h2>{s.val}</h2>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* TESTIMONIALS */}
      <div className="testimonials-section">
        <p className="testimonial-label">Clients Testimonials</p>
        <h1>What Our Customers Say</h1>
        <div className="testimonial-cards">
          {[
            { img: 'tc1.jpg', name: 'Joshua Liddell', role: 'Company Owner' },
            { img: 'tc2.jpg', name: 'Arush Aggarwal', role: 'Senior Manager' },
            { img: 'tc3.jpg', name: 'Rosy Flower Gaggero', role: 'CEO And Founder' },
          ].map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-top">
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <span className="quote-icon">&ldquo;</span>
              </div>
              <p>I requested a UI update gig and received an excellent job from Maria! A talented young UI/UX designer who will beat your expectations and give quick feedback. Will definitely work with again!</p>
              <div className="reviewer">
                <img src={`/Images/${t.img}`} alt={t.name} />
                <div>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="carousel-indicators-custom">
          {[0, 1, 2, 3, 4].map((i) => (
            <button key={i} className={i === 0 ? 'active' : ''}></button>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
