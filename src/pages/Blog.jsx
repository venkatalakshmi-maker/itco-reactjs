import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import BlogSidebar from '../components/BlogSidebar';
import FooterNewsletter from '../components/FooterNewsletter';

const posts = [
  { img: 'blog1.jpg', title: 'Everything you need to learn about IT Solution for your Company.' },
  { img: 'blog2.jpg', title: "It's Time To Design Your Dream Outdoor Living Space" },
  { img: 'blog3.jpg', title: 'Maximizing Productivity with IT Support Service' },
];

function Blog() {
  return (
    <>
      <Header />
      <PageHero title="Our Blogs" />

      <section className="blog-section">
        <div className="blog-container">
          <div className="blog-posts">
            {posts.map((p, i) => (
              <article className="blog-post-card" key={i}>
                <div className="post-img">
                  <img src={`/Images/${p.img}`} alt={p.title} />
                </div>
                <div className="post-body">
                  <div className="post-meta">
                    <span><i className="fa-regular fa-user"></i> Admin</span>
                    <span><i className="fa-regular fa-calendar"></i> October 2, 2023</span>
                  </div>
                  <h3><Link to="/blog-details">{p.title}</Link></h3>
                  <p>With over a decade of experience, we've established ourselves as one of the pioneering agencies in the region. Our small, flexible, agile and design-led structures and processes allow us to be highly responsive and innovative.</p>
                  <Link to="/blog-details" className="read-more-btn-blog">Read More <i className="fa-solid fa-arrow-right"></i></Link>
                </div>
              </article>
            ))}

            <div className="pagination">
              {[1,2,3].map((n,i) => (
                <button className={`page-btn ${i===0?'active':''}`} key={n}>{n}</button>
              ))}
              <button className="page-btn">
                <i className="fa-solid fa-chevron-right"></i><i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>

          <BlogSidebar />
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

export default Blog;
