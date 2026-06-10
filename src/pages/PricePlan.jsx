import React, { useState } from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';

const plans = [
  { type: 'light', label: 'Basic Plan', price: '110', popular: false },
  { type: 'dark',  label: 'Popular',    price: '210', popular: true  },
  { type: 'light', label: 'Custom',     price: '310', popular: false },
];

const features = [
  'Key Words Optimized',
  'Top 10 Ranking Guarantee',
  'Weekly Reporting',
  'Key Words Optimized',
  'Top 10 Ranking Guarantee',
  'Unlimited Users',
];

const faqs = [
  { q: 'What Does Having Managed Your Services Provider?' },
  { q: 'What You About Say Your Business Palning ?' },
  { q: 'You Have a Unique Way Of The Working in IT?' },
  { q: 'What Types Of Systems Do You Support ?' },
];

const faqAnswer = 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation.';

export default function PricePlan() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Header />
      <PageHero title="Our Pricing" current="Pricing" />

      {/* PRICING */}
      <section className="pp-pricing-section">
        <span className="pp-label">Our Pricing</span>
        <h1 className="pp-title">Find the Right Plan</h1>
        <div className="pp-cards">
          {plans.map((p, i) => (
            <div className={`pp-card ${p.type === 'dark' ? 'pp-card-dark' : 'pp-card-light'}`} key={i}>
              {p.popular
                ? <span className="pp-popular-tag">Popular</span>
                : <h3>{p.label}</h3>
              }
              <div className="pp-price">
                <sup>$</sup>{p.price} <span>/Per Month</span>
              </div>
              <button className={`pp-discover-btn ${p.type === 'dark' ? 'pp-btn-filled' : 'pp-btn-outline'}`}>
                Discover More
              </button>
              <ul className="pp-features list-unstyled m-0">
                {features.map((f, j) => (
                  <li key={j}>
                    <i className="fa-solid fa-circle-check"></i> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SUBSCRIBE */}
      <div className="pp-subscribe">
        <img src="/Images/service1.jpg" alt="subscribe" />
        <div className="pp-subinfo">
          <h1>Subscribe to Our Newsletter</h1>
          <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          <div className="pp-mailbox">
            <input type="email" placeholder="Enter Your Email" />
            <button>Subscribe Now</button>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="pp-faq-section">
        <div className="pp-faq-left">
          <span className="pp-label">FAQs</span>
          <h1 className="pp-faq-title">Looking For Answers?</h1>
          <div className="pp-accordion">
            {faqs.map((item, i) => (
              <div className={`pp-accordion-item ${openFaq === i ? 'pp-active' : ''}`} key={i}>
                <button
                  className="pp-accordion-header"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <i className={`fa-solid ${openFaq === i ? 'fa-minus' : 'fa-plus'}`}></i>
                </button>
                {openFaq === i && (
                  <div className="pp-accordion-body">
                    <p>{faqAnswer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="pp-faq-right">
          <img src="/Images/faq.webp" alt="faq" />
        </div>
      </div>

      {/* FOOTER NEWSLETTER (unique style for this page) */}
      <div className="pp-footer-newsletter-strip">
        <div className="pp-footer-newsletter-inner">
          <h2>Subscribe to Our Newsletter for the daily Updates</h2>
          <div className="pp-footer-mailbox">
            <input type="email" placeholder="Enter Your Email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}