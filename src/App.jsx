import { BrowserRouter } from "react-router-dom";

import { About, Contact, Hero, Navbar, Tech, Works } from "./components";
import Experience from "./components/Experience";
import Credentials from "./components/Credentials";
import "./portfolio.css";

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="portfolio-app">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Credentials />
          <Works />
          <Tech />
          <Contact />
        </main>
        <footer className="site-footer"><span>© Akash Nagarajan</span><a href="#home">Back to top ↑</a></footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
