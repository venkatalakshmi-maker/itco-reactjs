import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import FooterNewsletter from '../components/FooterNewsletter';

function Contact() {
  return (
    <>
      <Header />
      <PageHero title="Contact Us" />

      <div className="map-section">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2997.2!2d-76.0!3d42.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d0d76b8df28a2b%3A0x123!2s66+Golden+St%2C+Kirkwood%2C+NY+13795!5e0!3m2!1sen!2sus!4v1"
          title="map" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <section className="contact-section">
        <div className="contact-inner">
          <div className="contact-form-wrap">
            <h2>Get A Quote</h2>
            <div className="form-grid">
              <div className="input-wrap"><input type="text" placeholder="Enter Name" /></div>
              <div className="input-wrap"><input type="email" placeholder="Enter Email" /></div>
              <div className="input-wrap"><input type="text" placeholder="Enter Subject" /></div>
              <div className="input-wrap"><input type="tel" placeholder="Enter Phone" /></div>
              <div className="input-wrap full"><textarea placeholder="Enter Message..." rows="6"></textarea></div>
              <div className="input-wrap full"><button className="send-btn">Send Message</button></div>
            </div>
          </div>

          <div className="contact-info-wrap">
            <h2>Get In Touch</h2>
            <p className="info-desc">These are the phrases we stay via way of means of in the whole lot we do. Each brand we build, and we create.</p>

            {[
              { icon: 'fa-location-dot', title: 'Location', text: '7 Green Lake Street Crawfordsville, IN 47933' },
              { icon: 'fa-phone', title: 'Call Now', text: '+1801.234.5678 +1784.386.8687' },
              { icon: 'fa-envelope', title: 'Email Us', text: 'mehedi@company.com' },
            ].map((item) => (
              <div className="info-item" key={item.title}>
                <div className="info-icon"><i className={`fa-solid ${item.icon}`}></i></div>
                <div className="info-text">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}

            <div className="info-socials">
              {['facebook-f','linkedin-in','twitter','instagram'].map(s => (
                <a href="#" key={s}><i className={`fa-brands fa-${s}`}></i></a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterNewsletter />
      <Footer />
      <button className="back-top" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>
        <i className="fa-solid fa-chevron-up"></i>
      </button>
    </>
  );
}

export default Contact;
