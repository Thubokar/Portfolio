import { useMemo } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { githubHighlights } from '../data/portfolioData';

export default function GithubActivity() {
  const contributionGrid = useMemo(() => {
    const cells = [];
    for (let i = 0; i < 140; i += 1) {
      const level = (i * 7 + (i % 5) * 3) % 5;
      cells.push(level);
    }
    return cells;
  }, []);

  return (
    <section id="github" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Github size={14} /> GitHub Activity
          </span>
          <h2 className="section-title">Repositories &amp; code highlights</h2>
          <p className="section-subtitle">
            Explore my Java backend, Spring Boot, and academic web development repositories on GitHub.
          </p>
        </div>

        <div className="card github-overview">
          <div className="github-stats-row">
            {githubHighlights.stats.map((stat) => (
              <div key={stat.label} className="github-stat">
                <span className="github-stat-val font-display">{stat.value}</span>
                <span className="github-stat-lbl">{stat.label}</span>
              </div>
            ))}
            <a
              href={githubHighlights.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary github-profile-btn"
            >
              <Github size={18} />
              @{githubHighlights.username}
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="heatmap-wrapper" aria-label="GitHub contribution activity visualization">
            <div className="heatmap-grid">
              {contributionGrid.map((level, idx) => (
                <span key={idx} className={`heat-cell level-${level}`} />
              ))}
            </div>
            <div className="heatmap-legend">
              <span>Less</span>
              <span className="heat-cell level-0" />
              <span className="heat-cell level-1" />
              <span className="heat-cell level-2" />
              <span className="heat-cell level-3" />
              <span className="heat-cell level-4" />
              <span>More</span>
            </div>
          </div>
        </div>

        <div className="repos-grid">
          {githubHighlights.pinnedRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card repo-card"
            >
              <div className="repo-head">
                <span className="font-mono repo-name">{repo.name}</span>
                <ExternalLink size={15} className="repo-arrow" />
              </div>
              <p className="repo-desc">{repo.description}</p>
              <div className="repo-meta">
                <span className="repo-lang">
                  <span className="lang-dot" />
                  {repo.language}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
