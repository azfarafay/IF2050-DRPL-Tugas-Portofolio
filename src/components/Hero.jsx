import { motion } from "framer-motion";
import fotoProfil from "../assets/foto_profil.jpg";
import { PROFILE } from "../data/portfolio";
import { ArrowDownIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";
import "./Hero.css";

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section">
      <div className="page-container">
        <div className="hero-bento">
          {/* Left Bento Module: Identity & CTA */}
          <motion.div
            className="bento-card hero-main-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div>
              <div className="hero-eyebrow">
                <span>00 / PORTFOLIO</span>
                <span className="hero-eyebrow-sep">·</span>
                <span className="hero-eyebrow-muted">
                  {PROFILE.major} ({PROFILE.majorShort})
                </span>
              </div>

              <h1 className="hero-title">{PROFILE.name}</h1>

              <p className="hero-subtitle">{PROFILE.tagline}</p>

              <div className="hero-focus-row">
                {PROFILE.focusAreas.map((area) => (
                  <span key={area} className="chip chip--teal">
                    {area}
                  </span>
                ))}
              </div>

              <div className="hero-actions">
                <motion.button
                  type="button"
                  className="btn-primary"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollTo("projects")}
                >
                  <span>View Projects</span>
                  <ArrowDownIcon size={15} />
                </motion.button>

                <motion.a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                  <ArrowUpRightIcon size={14} />
                </motion.a>
              </div>
            </div>

            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <span className="hero-meta-label">Program</span>
                <span className="hero-meta-value">
                  {PROFILE.major} ({PROFILE.majorShort})
                </span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Institution</span>
                <span className="hero-meta-value">{PROFILE.university}</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Availability</span>
                <span className="hero-meta-value">Open to Collaborate</span>
              </div>
            </div>
          </motion.div>

          {/* Right Bento Module: Portrait & Status */}
          <motion.div
            className="bento-card hero-portrait-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <div className="hero-photo-frame">
              <img
                src={fotoProfil}
                alt={PROFILE.name}
                className="hero-photo"
              />
            </div>

            <div className="hero-status-bar">
              <span className="hero-status-left">
                <span className="hero-status-dot" />
                {PROFILE.location}
              </span>
              <span className="hero-status-right">{PROFILE.cohort}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
