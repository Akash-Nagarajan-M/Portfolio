import React from "react";
import { projects } from "../constants";
import { SectionWrapper } from "../hoc";

const Works = () => (
  <>
    <div className="section-heading">
      <p className="eyebrow">02 / SELECTED WORK</p>
      <h2>Projects<span className="accent">.</span></h2>
      <p className="section-intro">A selection of applications spanning web development, creative tools, and mobile experiences.</p>
    </div>
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className="project-card" key={project.name}>
          <div className="project-image">
            <img src={project.image} alt={project.name + " project preview"} loading="lazy" />
            <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="project-content">
            <div className="tag-list">{project.tags.map((tag) => <span key={tag.name}>{tag.name}</span>)}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.source_code_link} target="_blank" rel="noreferrer">View source code <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      ))}
    </div>
  </>
);
export default SectionWrapper(Works, "projects");
