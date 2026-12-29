import React from "react";
import { SectionWrapper } from "../hoc";

const roles = [
  {
    company: "Nokia", mark: "N", title: "Software Developer", dates: "Mar 2025 – Present",
    type: "Full-time · Hybrid", location: "Bengaluru, India", skills: ["Python", "AngularJS", "AI products"],
    highlights: [
      "Built and deployed on-premises MCP integrations for engineering systems.",
      "Shipped an AI assistant as a desktop application with mail, files, search, and knowledge bases.",
      "Developed a shared internal AI platform for chat, labs, and documentation.",
      "Trained a model using historical sales and bill-of-materials data to estimate quote pricing.",
      "Built repository indexing to help engineers query internal codebases.",
      "Automated test-plan generation from functional specifications and linked results to tickets and documents.",
      "Partnered with hardware engineers to replace spreadsheet-based release sign-off with a workflow tool."
    ]
  },
  {
    company: "Infinera", mark: "I", title: "Software Developer", dates: "Jul 2024 – Mar 2025",
    type: "Full-time · Hybrid", location: "Bengaluru, India", skills: ["AngularJS", "Python"]
  },
  {
    company: "Infinera", mark: "I", title: "Software Developer Intern", dates: "Jan 2024 – Jul 2024",
    type: "Internship", location: "Bengaluru, India", skills: []
  }
];

const Experience = () => (
  <>
    <div className="section-heading">
      <p className="eyebrow">02 / CAREER JOURNEY</p>
      <h2>Experience<span className="accent">.</span></h2>
    </div>
    <div className="experience-timeline">
      {roles.map((role) => (
        <article className="experience-entry" key={role.company + role.dates}>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="experience-card">
            <div className="experience-header">
              <span className="company-mark" aria-hidden="true">{role.mark}</span>
              <div className="role-title"><h3>{role.title}</h3><p>{role.company}</p></div>
              <span className="date-badge">{role.dates}</span>
            </div>
            <p className="role-meta">{role.type} · {role.location}</p>
            {role.skills.length > 0 && <div className="tag-list">{role.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>}
            {role.highlights && <details className="role-details">
              <summary>Key contributions</summary>
              <ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </details>}
          </div>
        </article>
      ))}
    </div>
  </>
);
export default SectionWrapper(Experience, "experience");
