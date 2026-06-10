import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const servicesList = [
  { label: 'Content Management',  slug: 'content-management' },
  { label: 'Information Security', slug: 'information-security' },
  { label: 'Software Development', slug: 'software-development', active: true },
  { label: 'Web Analysis',         slug: 'web-analysis' },
  { label: 'Digital Marketing',    slug: 'digital-marketing' },
  { label: 'Tech Support Pro',     slug: 'tech-support' },
];

export default function ServiceDetails() {
  return (
    <>
      <Header />
      <PageHero title="Service Details" current="Service Details" />

      {/* ── MAIN SECTION ── */}
      <section className="sd-section">
        <div className="sd-container">

          {/* ── LEFT / MAIN CONTENT ── */}
          <main className="sd-main">

            {/* Hero image */}
            <div className="sd-main-img">
              <img src="/Images/service2.jpg" alt="Service Details" />
            </div>

            {/* Overview */}
            <div className="sd-content-block">
              <h2>Service Overview</h2>
              <p>
                Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem
                ipsum quia var quaed inventore veritatis et quasi architecto beatae vitae dicta sunt
                explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus
                eros. Lorem Ipsum is simply dummy text of the been printing and typesetting industry. Lorem
                Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown
                printer took a galley of type and scrambled it to make.
              </p>
              <p>
                When an unknown printer took a galley of type and scrambled it to make a type specimen
                book. It leap survive not only five centurie, but also the leap into electronic typesetting,
                remaining essentially unchanged Lorem ipsum dolor sit amet consectetur adipiscing elit.
              </p>
            </div>

            {/* Service Center */}
            <div className="sd-content-block">
              <h2>Service Center</h2>
              <p>
                With over a decade of experience, we've established ourselves as one of the pioneering
                agencies in the region. Our small, flexible, agile and design-led structures and processes
                allow us to highly responsive and innovative. We're made of passionate leaders, strategists,
                managers, developers, animators and designers who work together under one umbrella. We are
                a digitally-led, service creative agency. We combine strategy, marketing, design.
              </p>
              <div className="sd-dual-images">
                <img src="/Images/sfeature1.jpg" alt="Feature 1" />
                <img src="/Images/sfeature2.jpg" alt="Feature 2" />
              </div>
            </div>

            {/* All Details */}
            <div className="sd-content-block">
              <h2>Services All Details</h2>
              <p>
                Cast obscure badger jeep quail congenialy when changed as cat jeepers affectionate thus
                facilisi goodness this far like ipsum dolor sit amet, consectetur adipisicing elits sed do
                eiusmod tempo et incididunt et laboret dolore magna aliqua enim ad minim. Eveniet in
                vulputate velit esse molestie consequat, illum dolore eu feugiat nulla facilisis at seds
                eros sed accumsan.
              </p>
              <ul className="sd-detail-list list-unstyled">
                <li><span className="sd-dot"></span> Aliquam Eros Justo, Posuere Loborti Robart That</li>
                <li><span className="sd-dot"></span> Fermentum Ullamcorper Viverra Laoreet</li>
                <li><span className="sd-dot"></span> Lobortis, Viverra Laoreet Augue Attis Hrculies</li>
                <li><span className="sd-dot"></span> Fermentum Ullamcorper Viverra Laoreet</li>
              </ul>
            </div>
          </main>

          {/* ── RIGHT SIDEBAR ── */}
          <aside className="sd-sidebar">

            {/* Services List Widget */}
            <div className="sd-widget">
              <h3 className="sd-widget-title">Services List</h3>
              <ul className="sd-services-nav list-unstyled m-0">
                {servicesList.map((s) => (
                  <li key={s.slug}>
                    <a
                      href={`?service=${s.slug}`}
                      className={s.active ? 'sd-nav-link active' : 'sd-nav-link'}
                    >
                      <span>{s.label}</span>
                      <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Need Help Widget */}
            <div className="sd-widget">
              <h3 className="sd-widget-title">Need help?</h3>
              <div className="sd-help-form">
                <input type="text"  placeholder="Enter Name" />
                <input type="email" placeholder="Enter Email" />
                <textarea placeholder="Enter Message..."></textarea>
                <button className="sd-send-btn">Send Message</button>
              </div>
            </div>

            {/* Download Brochures Widget */}
            <div className="sd-widget">
              <h3 className="sd-widget-title">Download Brochures</h3>
              <div className="sd-brochure-item">
                <div className="sd-brochure-icon">
                  <i className="fa-regular fa-file-lines"></i>
                </div>
                <div className="sd-brochure-info">
                  <p>
                    Business is a marketing discipline focused on growing visibility in organic
                    (non-paid) technic required.
                  </p>
                  <a href="#" className="sd-download-link">Click here to download</a>
                </div>
              </div>
            </div>

          </aside>
        </div>
      </section>

      <FooterNewsletter />
      <Footer />
    </>
  );
}