import { GraduationCap, Compass, User } from 'lucide-react';
import { about } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={14} /> About Me
          </span>
          <h2 className="section-title">Computer Science Graduate &amp; Java Backend Developer</h2>
        </div>

        <div className="about-grid">
          <div className="about-side">
            <div className="about-bio card">
              {about.summary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              <div className="about-highlights">
                {about.highlights.map((item) => (
                  <div key={item.label} className="highlight-chip">
                    <span className="highlight-label">{item.label}</span>
                    <strong className="highlight-value">{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-heading">
                <Compass size={20} className="icon-accent" />
                <h3>Career Interests</h3>
              </div>
              <div className="tag-row">
                {about.interests.map((interest) => (
                  <span key={interest} className="mini-tag accent-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-heading">
              <GraduationCap size={20} className="icon-accent" />
              <h3>Education</h3>
            </div>
            <div className="edu-list">
              {about.educationHistory.map((edu) => (
                <div key={edu.degree} className="edu-item">
                  <p className="edu-degree">{edu.degree}</p>
                  <p className="edu-meta">{edu.institution}</p>
                  <div className="edu-footer">
                    <span className="font-mono edu-period">{edu.period}</span>
                    <span className="edu-cgpa">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
