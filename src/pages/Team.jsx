import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const members = [
  { img: '/Images/team1.jpg', name: 'Edoardo Romussi',  role: 'Ui/Ux Designer' },
  { img: '/Images/team2.jpg', name: 'Jessica James',    role: 'Marketing Coordinator' },
  { img: '/Images/team3.jpg', name: 'Adrian Williams',  role: 'Web Designer' },
  { img: '/Images/team4.jpg', name: 'Laci Pletcher',    role: 'Process Analyst' },
  { img: '/Images/team5.jpg', name: 'Alex Brown',       role: 'Co-Founder' },
  { img: '/Images/team6.jpg', name: 'Rebecca Davis',    role: 'Web Developer' },
];

export default function Team() {
  return (
    <>
      <Header />
      <PageHero title="Our Team" current="Team" />

      {/* TEAM SECTION */}
      <section className="tm-section">
        <div className="tm-inner">
          <div className="text-center tm-head">
            <div className="tm-tag">Our Team Members</div>
            <h2 className="tm-heading">Building A Smarter Future Through IT</h2>
          </div>

          <div className="tm-grid">
            {members.map((m, i) => (
              <div className="tm-card" key={i}>
                <div className="tm-img-wrap">
                  <img src={m.img} alt={m.name} />
                  <div className="tm-socials">
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                    <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  </div>
                </div>
                <div className="tm-info">
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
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