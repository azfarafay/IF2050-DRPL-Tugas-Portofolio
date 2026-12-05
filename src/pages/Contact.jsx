import { useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
} from "../components/Icons";
import "./Contact.css";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="page-container">
        <motion.div
          className="bento-card contact-bento-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="card-eyebrow" style={{ marginBottom: 0 }}>
            03 / Contact
          </span>

          <p className="contact-lead">
            Interested in collaborating or discussing a project?
          </p>

          <a
            href={`mailto:${PROFILE.email}`}
            className="contact-email-link"
          >
            {PROFILE.email}
          </a>

          <div className="contact-actions">
            <motion.button
              type="button"
              className="btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopyEmail}
            >
              {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              <span>{copied ? "Copied to Clipboard" : "Copy Email"}</span>
            </motion.button>

            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary contact-github-btn"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <GitHubIcon size={16} />
              <span>{PROFILE.githubDisplay}</span>
              <ArrowUpRightIcon size={14} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
