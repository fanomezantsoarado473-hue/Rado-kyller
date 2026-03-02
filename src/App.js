import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/canvas/Navbar";
import Hero from "./components/canvas/Hero";
import About from "./components/canvas/About";
import Experience from "./components/canvas/Experience";
import Tech from "./components/canvas/Tech";
import Work from "./components/canvas/Work";
import Feedback from "./components/canvas/Feedback";
import Contact from "./components/canvas/Contact";
import StarCanvas from "./components/canvas/StarCanvas";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">

        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>

        <div className="relative z-0">
          <About />
          <Experience />
          <Tech />
          <Work />
          <Feedback />
          <Contact />
          <StarCanvas />
        </div>

      </div>
    </BrowserRouter>
  );
};

export default App;