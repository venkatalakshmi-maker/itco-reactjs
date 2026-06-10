import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import BlogSidebar from '../components/BlogSidebar';
import FooterNewsletter from '../components/FooterNewsletter';

const comments = [
  { img: 'comment1.jpg', name: 'Brooklyn Simmons', date: '28 April, 2023', indent: false, text: 'There are many different types of roofing materials to choose from, including asphalt shingles, Metal roofing, wood shakes, clay tiles, and slate. Each material has its' },
  { img: 'comment3.jpg', name: 'Marvin McKinney', date: '20 October, 2023', indent: true, text: 'Is a statement that highlights the importance of providing high-quality auto repair services. It suggests that the company or individual' },
  { img: 'comment3.jpg', name: 'Ronald Richards', date: '06 June, 2023', indent: false, text: 'There are many different types of roofing materials to choose from, including asphalt shingles, Metal roofing, wood shakes, clay tiles, and slate. Each material has its' },
];

function BlogDetails() {
  return (
    <>
      <Header />
      <PageHero title="Blog Details" />

      <section className="blog-section">
        <div className="blog-container">
          <div className="blog-posts">

            <div className="detail-main-img">
              <img src="/Images/blog1.jpg" alt="Blog Detail" />
            </div>

            <div className="detail-meta">
              <span><i className="fa-regular fa-user"></i> Admin</span>
              <span><i className="fa-regular fa-calendar"></i> October 2, 2023</span>
              <span><i className="fa-regular fa-comment"></i> Comment (03)</span>
            </div>

            <h2 className="detail-title">Everything you need to learn about IT Solution for your Company.</h2>

            <div className="detail-content">
              <p>With over a decade of experience, we've established ourselves as one of the pioneering agencies in the region. Our small, flexible, agile and design-led structures allow us to be highly responsive and innovative.</p>
              <p>The European languages are members of the same family. Their separate existence is a myth. Europe uses the same vocabulary. The languages only differ in their grammar, their pronunciation and their most common words.</p>

              <blockquote className="detail-quote">
                <span className="quote-icon"><i className="fa-solid fa-quote-right"></i></span>
                <p>Majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable "</p>
              </blockquote>

              <p>Everyone realizes why a new common language would be desirable: one could refuse to have uniform translators. To achieve this, it would be necessary to have uniform grammar, pronunciation and more common words.</p>

              <h4>Perfect From Beginning to End</h4>
              <p>Transfer details — choose the amount you want to send abroad, select how your receiver wants to get the money, and lastly, how you want to pay.</p>

              <ul className="detail-list">
                {['Aliquam Eros Justo, Posuere Loborti Robart That','Fermentum Ullamcorper Viverra Laoreet','Lobortis, Viverra Laoreet Augue Attis Hrculies','Fermentum Ullamcorper Viverra Laoreet'].map((item,i) => (
                  <li key={i}><span className="dot"></span> {item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-tag-share">
              <div className="detail-tags">
                <span className="label">Tag:</span>
                <a href="#" className="tag-link">#Technology</a>
                <a href="#" className="tag-link">#IT Business</a>
              </div>
              <div className="detail-share">
                <span className="label">Share:</span>
                {['facebook-f','linkedin-in','twitter','instagram'].map(s => (
                  <a href="#" key={s}><i className={`fa-brands fa-${s}`}></i></a>
                ))}
              </div>
            </div>

            <div className="author-box">
              <img src="/Images/author.jpg" alt="Ronald Richards" />
              <div className="author-info">
                <div className="author-top-row">
                  <div>
                    <h4>Ronald Richards</h4>
                    <span className="author-role">Founder & CEO</span>
                  </div>
                  <div className="author-socials">
                    {['facebook-f','linkedin-in','twitter','instagram'].map(s => (
                      <a href="#" key={s}><i className={`fa-brands fa-${s}`}></i></a>
                    ))}
                  </div>
                </div>
                <p>Delicate and specialty items are handled with the utmost care. We have specialized processes for such items to ensure they are cleaned gently and returned to you in pristine condition.</p>
              </div>
            </div>

            <div className="comments-section">
              <h3>Comments (03)</h3>
              <div className="comment-list">
                {comments.map((c, i) => (
                  <div className={`comment-item ${c.indent ? 'comment-indent' : ''}`} key={i}>
                    <img src={`/Images/${c.img}`} alt={c.name} />
                    <div className="comment-body">
                      <div className="comment-header">
                        <h5>{c.name}</h5>
                        <span className="comment-date"><i className="fa-regular fa-calendar"></i> {c.date}</span>
                        <a href="#" className="reply-btn">REPLY <i className="fa-solid fa-reply"></i></a>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="add-comment">
              <h3>Add Your Comment</h3>
              <p>Get in touch with us to see how we can help you with your project</p>
              <div className="comment-form">
                <div className="form-row">
                  <input type="text" placeholder="Enter Name" />
                  <input type="email" placeholder="Enter Email" />
                </div>
                <textarea placeholder="Enter Message..."></textarea>
                <button className="submit-btn">Submit Now</button>
              </div>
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

export default BlogDetails;
