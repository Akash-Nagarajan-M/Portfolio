import React from "react";

const SocialLinks = () => (
  <div className="social-links" aria-label="Professional profiles">
    <a href="https://leetcode.com/u/akash_nagarajan_m/" target="_blank" rel="noreferrer">
      <svg className="social-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m13 3-8 8a4 4 0 0 0 0 6l3 3a4 4 0 0 0 6 0l3-3M8 14h12M11 8l4-4" />
      </svg> LeetCode <span aria-hidden="true">↗</span>
    </a>
    <a href="https://www.linkedin.com/in/akash-nagarajan-m/" target="_blank" rel="noreferrer">
      <span className="linkedin-symbol" aria-hidden="true">in</span> LinkedIn <span aria-hidden="true">↗</span>
    </a>
  </div>
);
export default SocialLinks;
