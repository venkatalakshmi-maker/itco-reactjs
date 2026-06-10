import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import FooterNewsletter from '../components/FooterNewsletter';

const projects = [
  { img: '/Images/project4.webp',  cat: 'Software Development', title: 'Portfolio Home - Futuristic' },
  { img: '/Images/project5.webp',  cat: 'Data Processing',      title: 'Portfolio Home - Futuristic' },
  { img: '/Images/project6.webp',  cat: 'Digital Marketing',    title: 'Portfolio Home - Futuristic' },
  { img: '/Images/project07.webp', cat: 'Web Analysis',         title: 'Portfolio Home - Futuristic' },
  { img: '/Images/project08.webp', cat: 'Data Processing',      title: 'Portfolio Home - Futuristic' },
  { img: '/Images/project09.webp', cat: 'Digital Marketing',    title: 'Portfolio Home - Futuristic' },
];

export default function Project() {
  return (
    <>
      <Header />
      <PageHero title="Our Projects" current="Projects" />

      {/* PROJECTS SECTION */}
      <section className="proj-section">
        <div className="proj-container">
          <div className="proj-header">
            <span className="proj-tag">Latest Our Projects</span>
            <h2>Some Of Our Work</h2>
          </div>

          <div className="proj-grid">
            {projects.map((p, i) => (
              <div className="proj-card" key={i}>
                <div className="proj-img">
                  <img src={p.img} alt={p.cat} />
                  <div className="proj-hover">
                    <div className="proj-hover-info">
                      <a href="/project-details" className="proj-cat">{p.cat}</a>
                      <p>{p.title}</p>
                    </div>
                    <a href="/project-details" className="proj-arrow">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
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