import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "../data/portfolio";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  PlusMinusIcon,
} from "../components/Icons";
import "./Projects.css";

const Projects = ({ selectedSkill, onClearSkill }) => {
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id);

  return (
    <section id="projects" className="section-block">
      <div className="page-container">
        <div className="section-header">
          <div className="section-heading-row">
            <span className="section-index">02</span>
            <h2 className="section-title">Selected Projects</h2>
            <div className="section-hairline" />
          </div>
          <p className="section-subtitle">
            Click any project to inspect system architecture, security
            highlights, and technology stack.
          </p>
        </div>

        {selectedSkill && (
          <motion.div
            className="projects-filter-banner"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>
              Highlighting projects using <strong>{selectedSkill}</strong>
            </span>
            <button
              type="button"
              className="projects-filter-clear"
              onClick={onClearSkill}
            >
              Clear
            </button>
          </motion.div>
        )}

        <div className="projects-list">
          {PROJECTS.map((project, idx) => {
            const isOpen = expandedId === project.id;
            const isMatched =
              selectedSkill && project.matchedSkills.includes(selectedSkill);
            const isDimmed = selectedSkill && !isMatched;

            return (
              <motion.article
                key={project.id}
                className={`project-card ${
                  isOpen ? "project-card--open" : ""
                } ${isMatched ? "project-card--matched" : ""} ${
                  isDimmed ? "project-card--dimmed" : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <button
                  type="button"
                  className="project-header-btn"
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                  aria-expanded={isOpen}
                >
                  <div className="project-header-main">
                    <span className="project-meta-line">
                      {project.index} · {project.role} · {project.period}
                    </span>
                    <h3 className="project-title">{project.title}</h3>
                  </div>

                  <div className="project-header-right">
                    {!isOpen && (
                      <div className="project-preview-tags">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <span
                      className={`project-toggle-pill ${
                        !isOpen ? "project-toggle-pill--collapsed" : ""
                      }`}
                    >
                      <PlusMinusIcon open={isOpen} size={13} />
                      <span>{isOpen ? "Hide" : "Details"}</span>
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: "easeOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="project-detail-inner">
                        <p className="project-summary">{project.summary}</p>

                        <div className="project-highlights-grid">
                          {project.highlights.map((item) => (
                            <div
                              key={item.label}
                              className="project-highlight-item"
                            >
                              <span className="project-highlight-label">
                                {item.label}
                              </span>
                              <span className="project-highlight-value">
                                {item.value}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="project-footer-row">
                          <div className="project-tags-row">
                            {project.tags.map((tag) => (
                              <span key={tag} className="chip chip--teal">
                                {tag}
                              </span>
                            ))}
                          </div>

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-github-link"
                          >
                            <GitHubIcon size={16} />
                            <span>View on GitHub</span>
                            <ArrowUpRightIcon size={14} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
