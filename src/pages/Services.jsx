import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const serviceCards = [
  {
    img: '/Images/service1.jpg',
    title: 'Content Management',
    desc: 'We focus on the best practices it solutions and for services.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="56" height="56">
        <rect x="6" y="6" width="36" height="36" rx="4" stroke="#00B074" strokeWidth="2.5"/>
        <path d="M14 18h20M14 24h14M14 30h10" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    img: '/Images/service2.jpg',
    title: 'Information Security',
    desc: 'We focus on the best practices it solutions and for services.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="56" height="56">
        <path d="M24 4L8 12v12c0 10 7 19 16 22 9-3 16-12 16-22V12L24 4z" stroke="#00B074" strokeWidth="2.5"/>
        <circle cx="24" cy="24" r="5" stroke="#00B074" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    img: '/Images/service3.jpg',
    title: 'Software Development',
    desc: 'We focus on the best practices it solutions and for services.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="56" height="56">
        <polyline points="14,20 8,24 14,28" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
        <polyline points="34,20 40,24 34,28" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="28" y1="12" x2="20" y2="36" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    img: '/Images/service4.jpg',
    title: 'Content Management',
    desc: 'We focus on the best practices it solutions and for services.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="56" height="56">
        <rect x="6" y="6" width="36" height="36" rx="4" stroke="#00B074" strokeWidth="2.5"/>
        <path d="M14 18h20M14 24h14M14 30h10" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    img: '/Images/service5.jpg',
    title: 'Digital Marketing',
    desc: 'We focus on the best practices it solutions and for services.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="56" height="56">
        <path d="M8 32L20 20l8 8 12-16" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="38" cy="12" r="4" stroke="#00B074" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    img: '/Images/service6.jpg',
    title: 'Tech Support Pro',
    desc: 'We focus on the best practices it solutions and for services.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="56" height="56">
        <circle cx="24" cy="18" r="8" stroke="#00B074" strokeWidth="2.5"/>
        <path d="M10 40c0-8 6-14 14-14s14 6 14 14" stroke="#00B074" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const pricingPlans = [
  {
    type: 'light',
    label: 'Basic Plan',
    price: '110',
    btnClass: 'btn-outline-dark',
    features: [
      'Key Words Optimized',
      'Top 10 Ranking Guarantee',
      'Weekly Reporting',
      'Key Words Optimized',
      'Top 10 Ranking Guarantee',
      'Unlimited users',
    ],
  },
  {
    type: 'dark',
    label: 'Popular',
    price: '210',
    popular: true,
    btnClass: 'btn-success-filled',
    features: [
      'Key Words Optimized',
      'Top 10 Ranking Guarantee',
      'Weekly Reporting',
      'Key Words Optimized',
      'Top 10 Ranking Guarantee',
      'Unlimited users',
    ],
  },
  {
    type: 'light',
    label: 'Custom',
    price: '310',
    btnClass: 'btn-outline-dark',
    features: [
      'Key Words Optimized',
      'Top 10 Ranking Guarantee',
      'Weekly Reporting',
      'Key Words Optimized',
      'Top 10 Ranking Guarantee',
      'Unlimited users',
    ],
  },
];

export default function Services() {
  return (
    <>
      <Header />
      <PageHero title="Our Services" current="Services" />

      {/* ── SERVICES SECTION ── */}
      <section className="py-5" style={{ background: '#fff' }}>
        <div className="container" style={{ maxWidth: 1280 }}>
          {/* Section Head */}
          <div className="text-center mb-5">
            <div className="svc-tag mb-2">WHAT WE DO</div>
            <h2 className="svc-section-heading">Services That Help You Grow</h2>
          </div>

          {/* Grid */}
          <div className="row g-4">
            {serviceCards.map((card, i) => (
              <div className="col-12 col-md-6 col-lg-4" key={i}>
                <div className="svc-card h-100">
                  <div className="svc-card-img-wrap">
                    <img src={card.img} alt={card.title} />
                  </div>
                  <div className="svc-card-body d-flex justify-content-between align-items-start gap-3">
                    <div className="d-flex flex-column gap-2">
                      <h3 className="svc-card-title">{card.title}</h3>
                      <p className="svc-card-desc">{card.desc}</p>
                      <a href="/service-details" className="svc-read-more">
                        Read More <i className="fa-solid fa-arrow-right ms-1" style={{ fontSize: 14 }}></i>
                      </a>
                    </div>
                    <div className="svc-card-icon flex-shrink-0">{card.icon}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBSCRIBE STRIP ── */}
      <section className="svc-subscribe-strip">
        {/* Left: image */}
        <div className="svc-sub-img-side">
          <img src="/Images/service1.jpg" alt="Subscribe" />
          <div className="svc-play-btn">
            <i className="fa-solid fa-play"></i>
          </div>
        </div>
        {/* Right: content */}
        <div className="svc-sub-content-side">
          <h2>Subscribe to Our Newsletter</h2>
          <p>
            It is a long established fact that a reader will be distracted by the readable
            content of a page when looking at its layout.
          </p>
          <div className="svc-sub-form">
            <input type="email" placeholder="Enter Your Email" />
            <button>Subscribe Now</button>
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION ── */}
      <section className="py-5" style={{ background: '#fff' }}>
        <div className="container text-center" style={{ maxWidth: 1280 }}>
          <div className="svc-tag mb-2">OUR PRICING</div>
          <h2 className="svc-section-heading mb-5">Find the Right Plan</h2>

          <div className="row g-4 align-items-start">
            {pricingPlans.map((plan, i) => (
              <div className="col-12 col-md-4" key={i}>
                <div className={`svc-pricing-card ${plan.type === 'dark' ? 'svc-pricing-dark' : 'svc-pricing-light'}`}>
                  {/* Top */}
                  <div className="svc-pricing-top">
                    {plan.popular ? (
                      <span className="svc-popular-badge">Popular</span>
                    ) : (
                      <div className="svc-plan-name">{plan.label}</div>
                    )}
                    <div className="svc-price-row">
                      <span className="svc-price-dollar">$</span>
                      <span className="svc-price-num">{plan.price}</span>
                      <span className="svc-price-per">/Per Month</span>
                    </div>
                    <a
                      href="#"
                      className={`svc-plan-btn ${plan.type === 'dark' ? 'svc-plan-btn-filled' : 'svc-plan-btn-outline'}`}
                    >
                      Discover More
                    </a>
                  </div>
                  {/* Features */}
                  <div className="svc-pricing-features">
                    <ul className="svc-feature-list list-unstyled m-0">
                      {plan.features.map((f, j) => (
                        <li key={j}>
                          <i className="fa-solid fa-circle-check"></i>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterNewsletter />
      <Footer />
    </>
  );
}