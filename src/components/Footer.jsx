import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="font-display footer-logo">
            {profile.name}
          </span>
          <p className="footer-copy">
            &copy; {year} {profile.name}. Crafted with React, Vite &amp; clean CSS.
          </p>
        </div>

        <ul className="footer-links">
          {navLinks.slice(0, 6).map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="footer-right">
          <div className="footer-socials">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>

          <a href="#home" className="footer-top-btn" aria-label="Scroll back to top">
            <ArrowUp size={16} />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
