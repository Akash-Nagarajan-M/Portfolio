import { BrowserRouter } from "react-router-dom";

import { About, Contact, Hero, Navbar, Tech, Works } from "./components";
import "./portfolio.css";

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="portfolio-app">
        <Navbar />
        <main>
          <Hero />
          <About />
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
