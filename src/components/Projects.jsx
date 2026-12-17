import { useState, useMemo } from 'react';
import { FolderGit2, Github, Check } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [selectedTech, setSelectedTech] = useState('All');

  const techFilters = useMemo(() => {
    const allTechs = new Set(['All']);
    projects.forEach((p) => p.tech.forEach((t) => allTechs.add(t)));
    return Array.from(allTechs);
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') return projects;
    return projects.filter((p) => p.tech.includes(selectedTech));
  }, [selectedTech]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} /> Projects
          </span>
          <h2 className="section-title">Java backend &amp; web engineering projects</h2>
          <p className="section-subtitle">
            Filter by technology to explore REST APIs, multi-layered web apps, and training projects.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by technology">
          {techFilters.map((tech) => (
            <button
              key={tech}
              type="button"
              role="tab"
              aria-selected={selectedTech === tech}
              className={`filter-btn ${selectedTech === tech ? 'active' : ''}`}
              onClick={() => setSelectedTech(tech)}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="card project-card">
              <div className="project-top">
                <span className="project-category">{project.category}</span>
                {project.badge && <span className="prototype-pill">{project.badge}</span>}
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              {project.features && project.features.length > 0 && (
                <ul className="project-features">
                  {project.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={14} className="icon-green" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="tag-row">
                {project.tech.map((item) => (
                  <span key={item} className="mini-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-compact project-github-btn"
                >
                  <Github size={16} />
                  View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
