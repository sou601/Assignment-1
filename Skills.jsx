import React from 'react';

const skillCategories = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'React & JSX', level: 92 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'HTML5 & External CSS3', level: 94 },
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      { name: 'Node.js & Express', level: 82 },
      { name: 'REST API Integration', level: 88 },
      { name: 'SQL & PostgreSQL', level: 78 },
    ],
  },
  {
    category: 'Tooling & Design',
    items: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Vite & Build Systems', level: 84 },
      { name: 'Responsive UI Layout', level: 91 },
    ],
  },
];

function Skills() {
  return (
    <section id="a1-skills" className="a1-section">
      <h2 className="a1-section-title">Technical Skills</h2>
      <p className="a1-section-desc">
        Core languages, frameworks, and tools used in daily project work.
      </p>

      <div className="a1-skills-grid">
        {skillCategories.map((group) => (
          <div key={group.category} className="a1-skill-group">
            <h3 className="a1-skill-group-title">{group.category}</h3>
            {group.items.map((skill) => (
              <div key={skill.name} className="a1-skill-item">
                <div className="a1-skill-label-row">
                  <span>{skill.name}</span>
                  <span className="tabular-nums">{skill.level}%</span>
                </div>
                <div className="a1-skill-track">
                  <div
                    className="a1-skill-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
