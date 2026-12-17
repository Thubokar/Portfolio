import { Award, CheckCircle2 } from 'lucide-react';
import { achievements } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={14} /> Achievements &amp; Certifications
          </span>
          <h2 className="section-title">Milestones &amp; continuous learning</h2>
        </div>

        <div className="achievements-grid">
          {achievements.map((item, idx) => (
            <article key={idx} className="card achievement-card">
              <div className="achievement-top">
                <CheckCircle2 size={20} className="icon-green" />
                <span className="font-mono achievement-year">{item.year}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="achievement-issuer">{item.issuer}</p>
              <p className="achievement-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
