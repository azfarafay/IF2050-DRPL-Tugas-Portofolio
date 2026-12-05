import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import { PROFILE } from "./data/portfolio";

function App() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Hero />
        <About
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <Projects
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <Contact />
      </main>

      <footer className="site-footer">
        <p className="site-footer-text">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React &amp;
          Framer Motion
        </p>
      </footer>
    </div>
  );
}

export default App;
