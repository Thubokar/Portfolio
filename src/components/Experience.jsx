import { Briefcase, BookOpen, Calendar, MapPin, Award, FileText, Github } from 'lucide-react';
import { timeline } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Briefcase size={14} /> Experience &amp; Training
          </span>
          <h2 className="section-title">Internship &amp; Java Full Stack training</h2>
        </div>

        <div className="timeline">
          {timeline.map((item, idx) => (
            <article key={idx} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                {item.kind === 'training' ? <BookOpen size={16} /> : <Briefcase size={16} />}
              </div>

              <div className="card timeline-card">
                <div className="timeline-head">
                  <div>
                    <span
                      className={`exp-kind-badge ${
                        item.kind === 'training' ? 'training-badge' : 'internship-badge'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <h3>{item.title}</h3>
                    <p className="timeline-org">{item.organization}</p>
                  </div>

                  <div className="timeline-meta-col">
                    <span className="timeline-period font-mono">
                      <Calendar size={14} /> {item.duration}
                    </span>
                    {item.workMode && (
                      <span className="timeline-period">
                        <MapPin size={14} /> {item.workMode}
                      </span>
                    )}
                  </div>
                </div>

                <p className="timeline-desc">{item.description}</p>

                {item.certificate && (
                  <p className="timeline-cert">
                    <Award size={15} className="icon-green" />
                    <span>Certificate: {item.certificate}</span>
                  </p>
                )}

                {item.trainingAreas && item.trainingAreas.length > 0 && (
                  <div className="training-areas">
                    <p className="training-label">Training Areas:</p>
                    <ul className="training-list">
                      {item.trainingAreas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.tech && item.tech.length > 0 && (
                  <div className="tag-row" style={{ marginTop: '0.9rem' }}>
                    {item.tech.map((t) => (
                      <span key={t} className="mini-tag accent-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {(item.documentUrl || item.githubUrl) && (
                  <div className="exp-actions">
                    {item.documentUrl && (
                      <a
                        href={item.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-compact"
                      >
                        <FileText size={16} />
                        {item.documentLabel || 'View Document'}
                      </a>
                    )}
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-compact"
                      >
                        <Github size={16} />
                        Training GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
