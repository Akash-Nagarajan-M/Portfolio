import React from "react";
import { SectionWrapper } from "../hoc";

const About = () => (
  <div className="about-layout">
    <div className="section-heading">
      <p className="eyebrow">01 / INTRODUCTION</p>
      <h2>About me<span className="accent">.</span></h2>
    </div>
    <div className="about-copy">
      <p>I’m Akash Nagarajan, a software development enthusiast who enjoys turning ideas into useful, well-crafted applications.</p>
      <p>My work spans full-stack web development, mobile apps, and creative tools. I enjoy solving problems, learning new technologies, and building experiences that connect code with real-world needs.</p>
      <a className="text-link" href="#contact">Let’s connect <span aria-hidden="true">↗</span></a>
    </div>
  </div>
);
export default SectionWrapper(About, "about");
