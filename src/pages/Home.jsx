import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Home() {
  const [slide, setSlide] = useState(0);

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-left">
          <p className="hero-tag">IT solutions for the new era</p>
          <h1 className="hero-heading">Beautiful IT services<br />for your success</h1>
          <p className="hero-sub">Leverage agile frameworks to provide a robust synopsis for high level overviews terative approaches bring table survival.</p>
          <div className="button-group">
            <button className="read-btn">Read More</button>
            <div className="play-section">
              <div className="play-btn">
                <i className="fa-solid fa-play"></i>
              </div>
              <span>Play Intro</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-image-wrapper">
            <div className="hero-shape">
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="90" stroke="rgba(0, 176, 116, 0.18)" strokeWidth="2.5" />
                <mask id="circle-mask">
                  <circle cx="100" cy="100" r="88" fill="white" />
                </mask>
                <g mask="url(#circle-mask)">
                  {[20, 45, 70, 95, 120, 145, 170].map((y) => (
                    <path key={y} d={`M -20,${y} Q 40,${y - 20} 100,${y} T 220,${y}`} stroke="rgba(0, 176, 116, 0.18)" strokeWidth="2.5" fill="none" />
                  ))}
                </g>
              </svg>
            </div>
            <div className="hero-image-outline"></div>
            <img src="/Images/hero-img1.jpg" alt="hero" />
          </div>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div className="about-section">
        <div className="second-container">
          <img src="/Images/about01.jpg" alt="about-main" className="img-1" />
          <img src="/Images/about02.jpg" alt="about-small" className="img-2" />
        </div>
        <div className="about-content">
          <p className="about-title">About Your Company</p>
          <h1>We Execute Our Ideas<br />From The Start to Finish</h1>
          <p className="about-text">Solve Business Problems And Automate Workflows With Artificial Intelligence-Based Solutions.</p>
          <div className="about-points">
            <p><i className="fa-solid fa-square-check"></i> Development of Financial Models</p>
            <p><i className="fa-solid fa-square-check"></i> Nifty team is a diverse network of consultants</p>
            <p><i className="fa-solid fa-square-check"></i> Industry professionals with a global mindset</p>
          </div>
          <button className="read-more-btn">Read More</button>
        </div>
      </div>

      {/* OUR SERVICES SECTION */}
      <div className="ourservices">
        <div className="service">
          <h3 className="section-tag">Our latest services</h3>
          <h1 className="section-heading">Our clients are the best at<br />IT Management</h1>
          <p className="section-sub">Our Custom Software Design And Development Teams Can Design, Build, Test, And Deliver A Product That Fits Both Your Vision And With Market Demand.</p>
          <button className="button-2">View All Services</button>
        </div>
        <div className="service-right">
          {[
            { icon: 'fa-code', title: 'Software Development', filled: false },
            { icon: 'fa-chart-line', title: 'Data Analysis', filled: true },
            { icon: 'fa-mobile-screen-button', title: 'App Development', filled: false },
            { icon: 'fa-briefcase', title: 'IT Consulting', filled: false },
          ].map((s, i) => (
            <React.Fragment key={i}>
              {i > 0 && <hr />}
              <div className="service-item">
                <div className={`icon-circle ${s.filled ? 'filled' : 'outline'}`}>
                  <i className={`fa-solid ${s.icon}`} style={{ fontSize: '24px', color: s.filled ? '#fff' : '#00b074' }}></i>
                </div>
                <div className="service-info">
                  <h2>{s.title}</h2>
                  <p>Indeed vanity excuse or mr lovers of on.</p>
                </div>
                <span className="arrow">↗</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* SUBSCRIBE SECTION */}
      <div className="suscribe">
        <img src="/Images/service1.jpg" alt="subscribe" />
        <div className="subinfo">
          <h1>Subscribe to Our Newsletter</h1>
          <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          <div className="mail-box">
            <input type="email" placeholder="Enter your email" />
            <button className="sub-btn">Subscribe Now</button>
          </div>
        </div>
      </div>

      {/* PROJECT SECTION */}
      <div className="project-section">
        <div className="project-header">
          <div className="project-title">
            <h3 className="section-tag">Latest Project</h3>
            <h1>Let's Look Our Global Projects</h1>
          </div>
          <div className="arrow-btns">
            <button className="arrow-btn" onClick={() => setSlide(0)}>&#8592;</button>
            <button className="arrow-btn" onClick={() => setSlide(1)}>&#8594;</button>
          </div>
        </div>
        <div className="slider-wrapper">
          <div className="projectinfo" style={{ transform: `translateX(-${slide * 100}%)` }}>
            {[0, 1].map((g) => (
  <div className="slide-group" key={g}>
    <div className="project-card">
      <img src="/Images/project1.jpg" alt="Project 1" />
      <div className="card-label">
        <div>
          <h3>Project Development</h3>
          <p>IT Management</p>
        </div>
        <span className="card-arrow">&#8599;</span>
      </div>
    </div>
    <div className="project-card">
      <img src="/Images/project2.jpg" alt="Project 2" />
      <div className="card-label">
        <div>
          <h3>Project Development</h3>
          <p>IT Management</p>
        </div>
        <span className="card-arrow">&#8599;</span>
      </div>
    </div>
    <div className="project-card">
      <img src="/Images/project3.jpg" alt="Project 3" />
      <div className="card-label">
        <div>
          <h3>Project Development</h3>
          <p>IT Management</p>
        </div>
        <span className="card-arrow">&#8599;</span>
      </div>
    </div>
  </div>
))}
          </div>
        </div>
      </div>

      {/* BUSINESS PROCESS SECTION */}
      <div className="business">
        <div className="business-process">
          <p className="section-tag">Business Process</p>
          <h1 className="section-heading">Easy Way Build Success<br />your Business Plan</h1>
          <p className="section-sub">Solve Business Problems And Automate Workflows With Artificial Intelligence-Based Solutions. Unlock The Hidden Power Of The Data You Already Have And Hand.</p>
          <div className="progress-section">
            {[
              { label: 'Productivity', val: 80 },
              { label: 'Digital Marketing', val: 75 },
              { label: 'Technology', val: 90 },
            ].map((p) => (
              <div className="progress-item" key={p.label}>
                <div className="progress-label">
                  <span>{p.label}</span>
                  <span className="badge-dark">{p.val}%</span>
                </div>
                <div className="progress-bar-custom">
                  <div className="progress-fill" style={{ width: `${p.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="image-business">
          <img src="/Images/about03.jpg" alt="business" />
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="review">
        {[
          { icon: 'fa-users', val: '200+', label: 'Team Member' },
          { icon: 'fa-handshake', val: '25K+', label: 'Complete Project' },
          { icon: 'fa-star', val: '18K+', label: 'Client Review' },
        ].map((s, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-icon"><i className={`fa-solid ${s.icon}`}></i></div>
            <div className="stat-divider"></div>
            <div className="stat-text">
              <h2>{s.val}</h2>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* PRICING SECTION */}
      <div className="pricing-section">
        <p className="pricing-label">Our Pricing</p>
        <h1 className="pricing-title">Find the Right Plan</h1>
        <div className="pricing-cards">
          {[
            { type: 'light', name: 'Basic Plan', price: '110', btnClass: 'outline' },
            { type: 'dark', name: null, price: '210', btnClass: 'filled', popular: true },
            { type: 'light', name: 'Custom', price: '310', btnClass: 'outline' },
          ].map((card, i) => (
            <div className={`pricing-card ${card.type}`} key={i}>
              {card.popular ? (
                <p className="popular-tag">Popular</p>
              ) : (
                <h3>{card.name}</h3>
              )}
              <div className="price"><sup>$</sup>{card.price} <span>/Per Month</span></div>
              <button className={`discover-btn ${card.btnClass}`}>Discover More</button>
              <ul className="features">
                {['Key Words Optimized', 'Top 10 Ranking Guarantee', 'Weekly Reporting', 'Key Words Optimized', 'Top 10 Ranking Guarantee'].map((f, j) => (
                  <li key={j}><i className="fa-solid fa-circle-check"></i> {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* BRANDS SECTION */}
      <div className="brands-section">
        <p>We have more than <span className="green-text">270+</span> Happy Customers<br />with satisfaction</p>
        <div className="brand-logos">
          {[1, 2, 3, 4, 5].map((n) => (
            <img key={n} src={`/Images/brand${n}.png`} alt={`brand-${n}`} />
          ))}
        </div>
      </div>

      {/* TESTIMONIALS SECTION */}
      <div className="testimonials-section">
        <p className="testimonial-label">Clients Testimonials</p>
        <h1>What Our Customers Say</h1>
        <div className="testimonial-cards">
          {[
            { img: 'tc1.jpg', name: 'Joshua Liddell', role: 'Company Owner' },
            { img: 'tc2.jpg', name: 'Arush Aggarwal', role: 'Senior Manager' },
            { img: 'tc3.jpg', name: 'Rosy Flower Gaggero', role: 'CEO And Founder' },
          ].map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-top">
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <span className="quote-icon">&ldquo;</span>
              </div>
              <p>I requested a UI update gig and received an excellent job from Maria! A talented young UI/UX designer who will beat your expectations and give quick feedback. Will definitely work with again!</p>
              <div className="reviewer">
                <img src={`/Images/${t.img}`} alt={t.name} />
                <div>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="carousel-indicators-custom">
          {[0, 1, 2, 3, 4].map((i) => (
            <button key={i} className={i === 0 ? 'active' : ''}></button>
          ))}
        </div>
      </div>

      {/* BLOGS SECTION */}
      <div className="blogs-intro">
        <p className="blog-label">Our Blogs</p>
        <h1>Latest News</h1>
        <div className="blog-section">
          <div className="blog-left">
            <img src="/Images/blog-f1big.webp" alt="blog-main" />
            <div className="blog-meta">
              <span><i className="fa-regular fa-user"></i> Admin</span>
              <span><i className="fa-regular fa-calendar"></i> October 2, 2023</span>
            </div>
            <h2>Everything you need to learn about IT Solution for your Company.</h2>
          </div>
          <div className="blog-right">
            {[
              { img: 'blog-s1.jpg', title: 'Everything you need to learn about IT Solution for your Company.' },
              { img: 'blog-s2.jpg', title: 'New Technology for System Security to improve security system' },
              { img: 'blog-s3.jpg', title: 'Analytical Solutions lorem ispsum take a trivial example.' },
            ].map((b, i) => (
              <React.Fragment key={i}>
                {i > 0 && <hr className="blog-divider" />}
                <div className="blog-item">
                  <img src={`/Images/${b.img}`} alt={`blog${i + 1}`} />
                  <div className="blog-item-info">
                    <div className="blog-meta">
                      <span><i className="fa-regular fa-user"></i> Admin</span>
                      <span><i className="fa-regular fa-calendar"></i> Dec 27, 2023</span>
                    </div>
                    <h3>{b.title}</h3>
                    <Link to="/blog-details" className="read-more-link">Read More →</Link>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;
