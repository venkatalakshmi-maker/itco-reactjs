import React from 'react';
import { Link } from 'react-router-dom';

function PageHero({ title }) {
  return (
    <div className="page-hero">
      <div className="page-hero-bg">
        <svg viewBox="0 0 1440 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100,160 Q300,30 700,200 T1500,100" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
          <path d="M-100,190 Q300,60 700,230 T1500,130" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
          <path d="M-100,220 Q300,90 700,260 T1500,160" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
          <path d="M-100,130 Q300,0 700,170 T1500,70" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
          <path d="M-100,100 Q300,-30 700,140 T1500,40" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
          <path d="M100,-50 C300,150 500,350 900,150 C1300,-50 1200,250 1500,150" stroke="rgba(0,176,116,0.05)" strokeWidth="1.2" fill="none" />
        </svg>
      </div>
      <div className="page-hero-container">
        <h1 className="page-title">{title}</h1>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <i className="fa-solid fa-chevron-right separator"></i>
          <span className="current-page">{title}</span>
        </div>
      </div>
    </div>
  );
}

export default PageHero;
