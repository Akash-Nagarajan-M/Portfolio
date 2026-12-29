import React from "react";
import SocialLinks from "./SocialLinks";

const Hero = () => (
  <section className="hero-shell" id="home">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER</p>
      <h1>Akash <span>Nagarajan.</span></h1>
      <p className="hero-description">Software developer building engineering tools, AI-powered products, and full-stack applications.</p>
      <div className="hero-actions">
        <a className="primary-button" href="#experience">View experience <span aria-hidden="true">↓</span></a>
        <a className="secondary-button" href="#projects">Explore projects <span aria-hidden="true">↗</span></a>
      </div>
      <SocialLinks />
    </div>
    <aside className="profile-summary" aria-label="Professional summary">
      <p className="eyebrow">CURRENT ROLE</p>
      <div className="summary-role"><span className="company-mark">N</span><div><h2>Software Developer</h2><p>Nokia</p></div></div>
      <div className="summary-meta"><span>Bengaluru, India</span><span>Since Mar 2025</span></div>
      <div className="summary-divider" />
      <p className="summary-label">Focus areas</p>
      <div className="tag-list"><span>Python</span><span>AngularJS</span><span>AI products</span></div>
    </aside>
  </section>
);
export default Hero;
