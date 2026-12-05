import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  EXPERIENCES,
  PROFILE,
  SKILL_CATEGORIES,
  SKILLS,
} from "../data/portfolio";
import { PlusMinusIcon } from "../components/Icons";
import "./About.css";

const About = ({ selectedSkill, onSelectSkill }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openExpId, setOpenExpId] = useState(EXPERIENCES[0].id);

  const visibleSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const handleSkillClick = (skillName) => {
    if (selectedSkill === skillName) {
      onSelectSkill(null);
    } else {
      onSelectSkill(skillName);
    }
  };

  return (
    <section id="about" className="section-block">
      <div className="page-container">
        <div className="section-header">
          <div className="section-heading-row">
            <span className="section-index">01</span>
            <h2 className="section-title">About &amp; Workspace</h2>
            <div className="section-hairline" />
          </div>
          <p className="section-subtitle">
            Background, technical toolkit, organizational leadership, and what
            is currently playing while I build.
          </p>
        </div>

        <div className="about-bento-grid">
          {/* Bento Module 1: Profile Bio */}
          <motion.div
            className="bento-card about-bio-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <span className="card-eyebrow">Profile</span>
              <p className="about-bio-text">{PROFILE.bio}</p>
            </div>
            <div className="about-bio-footnote">
              <span>Major: {PROFILE.major} ({PROFILE.majorShort})</span>
              <span>Base: {PROFILE.location}</span>
            </div>
          </motion.div>

          {/* Bento Module 2: Compact Spotify Player */}
          <motion.div
            className="bento-card about-spotify-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <span className="card-eyebrow">Currently Listening</span>
            <div className="spotify-embed-wrap">
              <iframe
                title="Currently Listening on Spotify"
                src={PROFILE.spotifyEmbedUrl}
                className="spotify-iframe"
                allowFullScreen=""
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Bento Module 3: Interactive Tech Stack */}
          <motion.div
            className="bento-card about-stack-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div>
              <span className="card-eyebrow">Tech Stack · Interactive</span>

              <div
                className="stack-filter-row"
                role="tablist"
                aria-label="Filter skills by category"
              >
                {SKILL_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    className={`stack-filter-btn ${
                      activeCategory === category
                        ? "stack-filter-btn--active"
                        : ""
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <motion.div layout className="stack-chips-wrap" style={{ marginTop: 18 }}>
                <AnimatePresence mode="popLayout">
                  {visibleSkills.map((skill) => {
                    const isSelected = selectedSkill === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        layout
                        type="button"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.18 }}
                        className={`skill-chip-btn ${
                          isSelected ? "skill-chip-btn--selected" : ""
                        }`}
                        onClick={() => handleSkillClick(skill.name)}
                        aria-pressed={isSelected}
                      >
                        {skill.name}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>

            <div className="stack-hint-row">
              <span>
                {selectedSkill
                  ? `Highlighting projects using ${selectedSkill}.`
                  : "Click any skill to highlight matching projects below."}
              </span>
              {selectedSkill && (
                <button
                  type="button"
                  className="stack-clear-btn"
                  onClick={() => onSelectSkill(null)}
                >
                  Clear filter
                </button>
              )}
            </div>
          </motion.div>

          {/* Bento Module 4: Expandable Organizational Experience */}
          <motion.div
            className="bento-card about-exp-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
          >
            <span className="card-eyebrow">Organizational Experience</span>

            <div className="exp-list">
              {EXPERIENCES.map((item) => {
                const isOpen = openExpId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`exp-item ${isOpen ? "exp-item--open" : ""}`}
                  >
                    <button
                      type="button"
                      className="exp-trigger"
                      onClick={() => setOpenExpId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                    >
                      <span>
                        <span className="exp-role">{item.role}</span>
                        <span className="exp-org">{item.org}</span>
                      </span>
                      <span className="exp-toggle-icon">
                        <PlusMinusIcon open={isOpen} size={13} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          style={{ overflow: "hidden" }}
                        >
                          <p className="exp-body">{item.summary}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
