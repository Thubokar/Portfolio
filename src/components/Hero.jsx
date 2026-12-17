import { useState, useEffect } from 'react';
import { Download, Mail, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = profile.roles[roleIndex];
    const speed = isDeleting ? 42 : 78;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1400);
        return;
      }
      if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profile.roles.length);
        return;
      }

      const nextLength = isDeleting ? displayText.length - 1 : displayText.length + 1;
      setDisplayText(currentRole.slice(0, nextLength));
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>

          <div className="hero-role-row" aria-live="polite">
            <span className="role-prefix font-mono">&gt;_</span>
            <span className="role-typed">{displayText}</span>
            <span className="role-cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero-subtitle">{profile.tagline}</p>

          <div className="hero-meta">
            <span>
              <MapPin size={15} /> {profile.location}
            </span>
            <span>&bull;</span>
            <span>{profile.headline}</span>
          </div>

          <div className="hero-actions">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn-primary"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Yash Thubokar on GitHub"
              className="social-pill"
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Yash Thubokar on LinkedIn"
              className="social-pill"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Yash Thubokar"
              className="social-pill"
            >
              <Mail size={18} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-frame">
            <img
              src={profile.avatar}
              alt={`${profile.name} profile portrait`}
              className="avatar-img"
              width="320"
              height="320"
            />
          </div>
          <div className="hero-terminal card">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <pre className="font-mono terminal-code">
              <code>
                {`@RestController
@RequestMapping("/api/v1/dev")
public class YashController {
  String stack = "Java 21 + Spring Boot";
  int gradYear = 2026;
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
