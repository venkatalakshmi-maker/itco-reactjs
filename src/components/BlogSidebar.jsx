import React from 'react';
import { Link } from 'react-router-dom';

function BlogSidebar() {
  return (
    <aside className="blog-sidebar">
      <div className="sidebar-widget search-widget">
        <h4>Search</h4>
        <div className="search-box">
          <input type="text" placeholder="Search here..." />
          <button><i className="fa-solid fa-magnifying-glass"></i></button>
        </div>
      </div>

      <div className="sidebar-widget categories-widget">
        <h4>Categories</h4>
        <ul className="category-list">
          {['Content Management','Information Security','Software Development','Web Analysis','Digital Marketing','Tech Support Pro'].map(c => (
            <li key={c}><a href="#">{c} <i className="fa-solid fa-arrow-right"></i></a></li>
          ))}
        </ul>
      </div>

      <div className="sidebar-widget recent-widget">
        <h4>Recent Posts</h4>
        {[{img:'recent1.jpg',title:'Efficiency redefined through technology.'},{img:'recent2.jpg',title:'IT Solution for your Company.'}].map((p,i) => (
          <div className="recent-post-item" key={i}>
            <img src={`/Images/${p.img}`} alt={p.title} />
            <div className="recent-post-info">
              <span><i className="fa-regular fa-calendar"></i> Oct 2, 2023</span>
              <h5><Link to="/blog-details">{p.title}</Link></h5>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-widget tags-widget">
        <h4>Tags</h4>
        <div className="tags-cloud">
          {['Interiour','Software','Design','Web Planting','Daily Inspiration'].map(t => (
            <a href="#" className="tag" key={t}>{t}</a>
          ))}
        </div>
      </div>

      <div className="sidebar-widget newsletter-widget">
        <h4>Subscribe to Our Newsletter for the daily Updates</h4>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email..." />
          <button>Subscribe</button>
        </div>
      </div>
    </aside>
  );
}

export default BlogSidebar;
