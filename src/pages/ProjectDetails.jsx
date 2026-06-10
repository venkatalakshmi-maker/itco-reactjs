import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const servicesList = [
  'Content Management',
  'Information Security',
  'Software Development',
  'Web Analysis',
  'Digital Marketing',
  'Tech Support Pro',
];

const bulletPoints = [
  'Aliquam Eros Justo, Posuere Loborti Robart That',
  'Fermentum Ullamcorper Viverra Laoreet',
  'Lobortis, Viverra Laoreet Augue Attis Hrculies',
  'Fermentum Ullamcorper Viverra Laoreet',
];

export default function ProjectDetails() {
  return (
    <>
      <Header />
      <PageHero title="Our Projects" current="Project Details" />

      <div className="pd-wrapper">
        <div className="pd-container">

          {/* SIDEBAR */}
          <aside className="pd-sidebar">

            {/* Services List */}
            <div className="pd-sidebar-box">
              <h4>Services List</h4>
              <ul className="pd-services-list list-unstyled m-0">
                {servicesList.map((s, i) => (
                  <li key={i}>
                    <a href="/service-details">
                      {s} <i className="fa-solid fa-arrow-right"></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in touch */}
            <div className="pd-sidebar-box">
              <h4>Get in touch</h4>
              <div className="pd-touch-form">
                <input type="text"  placeholder="Enter Name" />
                <input type="email" placeholder="Enter Email" />
                <textarea placeholder="Enter Message..."></textarea>
                <button className="pd-send-btn">Send Message</button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="pd-sidebar-box pd-contact-info">
              <div className="pd-contact-item">
                <div className="pd-contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                <div>
                  <h5>Location</h5>
                  <p>7 Green Lake Street<br />Crawfordsville, IN 47933</p>
                </div>
              </div>
              <div className="pd-contact-item">
                <div className="pd-contact-icon"><i className="fa-solid fa-phone"></i></div>
                <div>
                  <h5>Call Now</h5>
                  <p>+1801.234.5678<br />+1784.386.8687</p>
                </div>
              </div>
              <div className="pd-contact-item">
                <div className="pd-contact-icon"><i className="fa-regular fa-envelope"></i></div>
                <div>
                  <h5>Email Us</h5>
                  <p>mehedi@company.com<br />info@company.com</p>
                </div>
              </div>
            </div>

          </aside>

          {/* MAIN CONTENT */}
          <div className="pd-main">

            <div className="pd-feature-img">
              <img src="/Images/project5.webp" alt="Project Feature" />
            </div>

            <h2 className="pd-heading">Solutions That Work For You</h2>
            <p className="pd-text">Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia var quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the been printing and typesetting industry.</p>
            <p className="pd-text">When an unknown printer took a galley of type and scrambled it to make a type specimen book. It leap survive not only five centurie, but also the leap into electronic typesetting, remaining essentially unchanged.</p>

            <h3 className="pd-subheading">Service Center</h3>
            <p className="pd-text">With over a decade of experience, we've established ourselves as one of the pioneering agencies in the region. Our small, flexible, agile and design-led structures and processes allow us to be highly responsive and innovative.</p>

            <div className="pd-img-grid">
              <img src="/Images/sfeature1.webp" alt="feature 1" />
              <img src="/Images/sfeature2.webp" alt="feature 2" />
              <img src="/Images/pfeature1.webp" alt="feature 3" />
              <img src="/Images/pfeature2.webp" alt="feature 4" />
            </div>

            <p className="pd-text">When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has leap survive not only five centurie, but also the leap into electronic typesetting.</p>

            <h3 className="pd-subheading">Work startup with us</h3>
            <p className="pd-text">Cast obscure badger jeep quail congenialy when changed as cat jeepers affectionate thus facilisi goodness this far like ipsum dolor sit amet, consectetur adipisicing elits sed do eiusmod tempo et incididunt et laboret dolore magna aliqua.</p>

            <ul className="pd-list list-unstyled">
              {bulletPoints.map((b, i) => (
                <li key={i}>
                  <i className="fa-solid fa-circle"></i> {b}
                </li>
              ))}
            </ul>

            <p className="pd-text">These solutions adapt innovative ideas to match your requirements, making cutting-edge concepts practical and beneficial for your specific situation.</p>

          </div>
        </div>
      </div>

      <FooterNewsletter />
      <Footer />
    </>
  );
}