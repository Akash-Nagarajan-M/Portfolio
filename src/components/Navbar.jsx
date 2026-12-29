import React, { useState } from "react";
import { navLinks } from "../constants";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">AN</span><span>Akash Nagarajan</span></a>
        <button className="menu-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <div className={"nav-links" + (open ? " is-open" : "")} id="nav-links">
          {navLinks.map((item) => <a key={item.id} href={"#" + item.id} onClick={() => setOpen(false)}>{item.title}</a>)}
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
