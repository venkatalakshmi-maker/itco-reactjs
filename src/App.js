import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import Team from './pages/Team';
import TeamDetails from './pages/TeamDetails';
import Project from './pages/Project';
import ProjectDetails from './pages/ProjectDetails';
import Testimonials from './pages/Testimonials';
import PricePlan from './pages/PricePlan';
import FAQ from './pages/FAQ';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog-details" element={<BlogDetails />} />
      <Route path="/services" element={<Services />} />
      <Route path="/service-details" element={<ServiceDetails />} />
      <Route path="/team" element={<Team />} />
      <Route path="/team-details" element={<TeamDetails />} />
      <Route path="/project" element={<Project />} />
      <Route path="/project-details" element={<ProjectDetails />} />
      <Route path="/testimonials" element={<Testimonials />} />
      <Route path="/price-plan" element={<PricePlan />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  );
}

export default App;
