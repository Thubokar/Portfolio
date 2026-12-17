import { Server, Database, Wrench, Code2, Cpu, CheckCircle2 } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Server,
  Database,
  Wrench,
  Code2,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Cpu size={14} /> Technical Skills
          </span>
          <h2 className="section-title">Core stack &amp; engineering toolkit</h2>
          <p className="section-subtitle">
            Focused on Core Java, Spring Boot, Spring MVC, relational databases, and backend tooling.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Code2;
            return (
              <article key={cat.id} className="card skill-card">
                <div className="card-heading">
                  <span className="skill-icon-box" aria-hidden="true">
                    <IconComponent size={20} />
                  </span>
                  <h3>{cat.title}</h3>
                </div>

                <div className="skill-pill-grid">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      <CheckCircle2 size={14} className="icon-accent" aria-hidden="true" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
