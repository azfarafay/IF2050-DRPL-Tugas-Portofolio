import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      let current = "home";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = "contact";
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <header className="navbar-wrapper">
        <motion.nav
          className="navbar-pill"
          aria-label="Primary Navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <button
            type="button"
            className="navbar-brand"
            onClick={() => scrollToSection("home")}
            aria-label="Back to top"
          >
            <span className="navbar-brand-dot" />
            <span className="navbar-brand-text">{PROFILE.handle}</span>
          </button>

          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`navbar-link-btn ${
                      isActive ? "navbar-link-btn--active" : ""
                    }`}
                    onClick={() => scrollToSection(item.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="navbar-active-bg"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-github-link"
            aria-label="Visit GitHub profile"
          >
            <GitHubIcon size={15} />
            <span className="navbar-github-label">GitHub</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </motion.nav>
      </header>
    </>
  );
};

export default Navbar;
