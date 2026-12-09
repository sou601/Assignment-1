import React from 'react';

const educationHistory = [
  {
    period: '2022 – 2026',
    grade: 'CGPA: 9.24 / 10',
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'National Institute of Technology Karnataka',
    notes:
      'Coursework in Data Structures, Web Engineering, Database Management Systems, and Human-Computer Interaction.',
  },
  {
    period: '2020 – 2022',
    grade: '95.6% Aggregate',
    degree: 'Higher Secondary Certificate (Science & Mathematics)',
    institution: 'National Public School, Indiranagar',
    notes:
      'Focused on Physics, Mathematics, and Computer Science with distinction in programming fundamentals.',
  },
];

function Education() {
  return (
    <section id="a1-education" className="a1-section">
      <h2 className="a1-section-title">Education</h2>
      <p className="a1-section-desc">
        Academic qualifications and core engineering coursework.
      </p>

      <div className="a1-edu-list">
        {educationHistory.map((item) => (
          <article key={item.degree} className="a1-edu-card">
            <div className="a1-edu-meta">
              {item.period} · {item.grade}
            </div>
            <h3 className="a1-edu-degree">{item.degree}</h3>
            <p className="a1-edu-school">{item.institution}</p>
            <p className="a1-edu-notes">{item.notes}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;
