import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const reviews = [
  { img: '/Images/tc1.jpg', name: 'Joshua Liddell',     role: 'Company Owner' },
  { img: '/Images/tc2.jpg', name: 'Arush Aggarwal',     role: 'Senior Manager' },
  { img: '/Images/tc3.jpg', name: 'Rosy Flower Gaggero', role: 'CEO And Founder' },
];

const text = "I requested a UI update gig and received an excellent job from Maria! A talented young UI/UX designer who will beat your expectations and give quick feedback. Will definitely work with again!";

// 2 rows of 3 cards each
const rows = [reviews, reviews];

export default function Testimonials() {
  return (
    <>
      <Header />
      <PageHero title="Testimonials" current="Testimonials" />

      <section className="testi-section">
        <div className="testi-container">
          <div className="testi-header">
            <span className="testi-tag">Clients Testimonials</span>
            <h2>What Our Customers Say</h2>
          </div>

          {rows.map((row, ri) => (
            <div className="testi-grid" key={ri}>
              {row.map((r, i) => (
                <div className="testi-card" key={i}>
                  <div className="testi-top">
                    <div className="testi-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                    <span className="testi-quote">&ldquo;</span>
                  </div>
                  <p>{text}</p>
                  <div className="testi-reviewer">
                    <img src={r.img} alt={r.name} />
                    <div>
                      <h4>{r.name}</h4>
                      <p>{r.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <FooterNewsletter />
      <Footer />
    </>
  );
}