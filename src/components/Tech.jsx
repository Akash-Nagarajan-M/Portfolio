import React from "react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => (
  <>
    <div className="section-heading">
      <p className="eyebrow">03 / TOOLKIT</p>
      <h2>Technologies<span className="accent">.</span></h2>
    </div>
    <div className="tech-grid">
      {technologies.map((technology) => (
        <div className="tech-item" key={technology.name}>
          <img src={technology.icon} alt="" loading="lazy" />
          <span>{technology.name}</span>
        </div>
      ))}
    </div>
  </>
);
export default SectionWrapper(Tech, "skills");
