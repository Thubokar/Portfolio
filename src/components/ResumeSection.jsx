import { FileText, Download, Eye } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ResumeSection() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="card resume-banner">
          <div className="resume-info">
            <span className="section-eyebrow">
              <FileText size={14} /> Resume
            </span>
            <h2 className="section-title">Want a quick overview of my qualifications?</h2>
            <p className="section-subtitle">
              Download my latest resume in PDF format covering my Java &amp; Spring Boot projects, academic background, and technical skills.
            </p>
          </div>

          <div className="resume-actions">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn-primary"
            >
              <Download size={18} />
              Download PDF
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Eye size={18} />
              Preview Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
