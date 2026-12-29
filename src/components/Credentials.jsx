import React from "react";
import { SectionWrapper } from "../hoc";

const Credentials = () => (
  <>
    <div className="section-heading">
      <p className="eyebrow">03 / EDUCATION &amp; CERTIFICATIONS</p>
      <h2>Credentials<span className="accent">.</span></h2>
    </div>
    <div className="credential-grid">
      <article className="credential-card">
        <span className="credential-label">EDUCATION</span>
        <h3>BTech, Information Technology</h3>
        <p>Madras Institute of Technology</p>
        <small>2020 – 2024 · CGPA 9.27</small>
      </article>
      <article className="credential-card">
        <span className="credential-label">GOOGLE CLOUD</span>
        <h3>Professional Cloud Architect</h3>
        <p>Google Cloud Certified</p>
        <small>Sep 2026 – Sep 2028</small>
      </article>
      <article className="credential-card">
        <span className="credential-label">GOOGLE</span>
        <h3>Generative AI Leader</h3>
        <p>Google certification</p>
      </article>
    </div>
  </>
);
export default SectionWrapper(Credentials, "credentials");
