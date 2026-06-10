import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const skills = [
  { label: 'Productivity',      pct: 80 },
  { label: 'Digital Marketing', pct: 75 },
  { label: 'Technology',        pct: 90 },
];

export default function TeamDetails() {
  return (
    <>
      <Header />
      <PageHero title="Team Details" current="Team Details" />

      {/* MEMBER PROFILE */}
      <section className="td-member-section">
        <div className="td-member-inner">
          <div className="td-member-profile">
            <div className="td-member-img-wrap">
              <img src="/Images/member.jpg" alt="Edoardo Romussi" />
            </div>
            <div className="td-member-info">
              <h2>Edoardo Romussi</h2>
              <h4>Marketing Coordinator</h4>
              <p>My name is Edoardo Romussi. In my 6 years of work experience in SEO, I have gained and designed digital experiences.</p>
              <p>My motivation has always been to understand and learn from people, which is why in my professional development, I have focused my attention on working experience design.</p>
              <div className="td-member-follow">
                <span>Follow me:</span>
                <div className="td-follow-icons">
                  <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                  <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  <a href="#"><i className="fa-brands fa-twitter"></i></a>
                  <a href="#"><i className="fa-brands fa-instagram"></i></a>
                </div>
              </div>
              <a href="/contact" className="td-contact-btn">Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL EXPERIENCE */}
      <section className="td-exp-section">
        <div className="td-exp-inner">
          <div className="td-exp-left">
            <h2>Personal Experience</h2>
            <p>When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries architecto dolorem ipsum When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five.</p>
          </div>
          <div className="td-exp-right">
            {skills.map((s, i) => (
              <div className="td-skill-bar" key={i}>
                <div className="td-skill-label">
                  <span>{s.label}</span>
                  <span className="td-skill-pct">{s.pct}%</span>
                </div>
                <div className="td-skill-track">
                  <div className="td-skill-fill" style={{ width: `${s.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="td-contact-section">
        <div className="td-contact-inner">
          <div className="text-center td-contact-head">
            <div className="tm-tag">Contact With Us Now</div>
            <h2 className="tm-heading">Feel Free to Write Our Technology Experts</h2>
          </div>
          <div className="td-contact-form">
            <div className="td-form-row">
              <input type="text"  placeholder="Enter Name" />
              <input type="email" placeholder="Enter Email" />
            </div>
            <div className="td-form-row">
              <input type="text" placeholder="Enter Subject" />
              <input type="tel"  placeholder="Enter Phone" />
            </div>
            <textarea placeholder="Enter Message..."></textarea>
            <button className="td-send-btn">Send Message</button>
          </div>
        </div>
      </section>

      <FooterNewsletter />
      <Footer />
    </>
  );
}