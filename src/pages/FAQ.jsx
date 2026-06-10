import React, { useState } from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';

const faqAnswer = 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation.';

const leftFaqs = [
  'What Does Having Managed Your Services Provider?',
  'What You About Say Your Business Palning ?',
  'You Have a Unique Way Of The Working in IT?',
  'What Types Of Systems Do You Support ?',
];

const rightFaqs = [
  'What Does Having Managed Your Services Provider?',
  'What You About Say Your Business Palning ?',
  'You Have a Unique Way Of The Working in IT?',
  'What Types Of Systems Do You Support ?',
];

const testimonials = [
  { img: '/Images/tc1.jpg', name: 'Joshua Liddell',      role: 'Company Owner' },
  { img: '/Images/tc2.jpg', name: 'Arush Aggarwal',      role: 'Senior Manager' },
  { img: '/Images/tc3.jpg', name: 'Rosy Flower Gaggero', role: 'CEO And Founder' },
];

const testiText = '"Iqbal is fantastic, he understood our requirements in no time and delivered results right on our expectations. He was supportive all through the engagement."';

function AccordionCol({ items, colKey }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-col">
      {items.map((q, i) => (
        <div className={`faq-accordion-item ${open === i ? 'faq-active' : ''}`} key={i}>
          <button
            className="faq-accordion-header"
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{q}</span>
            <i className={`fa-solid ${open === i ? 'fa-minus' : 'fa-plus'}`}></i>
          </button>
          {open === i && (
            <div className="faq-accordion-body">
              <p>{faqAnswer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FAQ() {
  const [slide, setSlide] = useState(0);

  const prev = () => setSlide((slide - 1 + testimonials.length) % testimonials.length);
  const next = () => setSlide((slide + 1) % testimonials.length);

  const t = testimonials[slide];

  return (
    <>
      <Header />
      <PageHero title="FAQs" current="FAQs" />

      {/* FAQ SECTION */}
      <div className="faq-section">
        <div className="faq-top">
          <span className="faq-label">FAQs</span>
          <h1 className="faq-title">Looking For Answers?</h1>
        </div>
        <div className="faq-grid">
          <AccordionCol items={leftFaqs}  colKey="left" />
          <AccordionCol items={rightFaqs} colKey="right" />
        </div>
      </div>

      {/* TESTIMONIALS SLIDER */}
      <div className="faq-testi-section">
        <span className="faq-testi-label">Testimonials</span>
        <h1 className="faq-testi-heading">What Our Clients Say</h1>

        <div className="faq-slider-wrap">
          <button className="faq-slider-arrow faq-arrow-left" onClick={prev}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>

          <div className="faq-slide">
            <div className="faq-big-quote">&ldquo;&rdquo;</div>
            <p className="faq-testi-text">{testiText}</p>
            <hr className="faq-testi-divider" />
            <div className="faq-testi-author">
              <img src={t.img} alt={t.name} />
              <div>
                <h4>{t.name}</h4>
                <p>{t.role}</p>
              </div>
            </div>
          </div>

          <button className="faq-slider-arrow faq-arrow-right" onClick={next}>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>

      {/* FOOTER NEWSLETTER */}
      <div className="faq-footer-newsletter-strip">
        <div className="faq-footer-newsletter-inner">
          <h2>Subscribe to Our Newsletter for the daily Updates</h2>
          <div className="faq-footer-mailbox">
            <input type="email" placeholder="Enter Your Email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}