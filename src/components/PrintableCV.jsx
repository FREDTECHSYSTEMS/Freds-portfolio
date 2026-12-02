import React from 'react';
import {
  PROFILE,
  EXPERIENCES,
  EDUCATION,
  CERTIFICATIONS,
  SKILL_CATEGORIES,
  HOLDINGS,
  CONTACTS,
} from '../data/portfolioData';

export default function PrintableCV() {
  return (
    <div className="print-cv" aria-hidden="true">
      <header className="print-cv-header">
        <h1>{PROFILE.name}</h1>
        <p className="print-cv-sub">{PROFILE.headline}</p>
        <p className="print-cv-meta">
          {PROFILE.badges.join(' · ')}
        </p>
        <p className="print-cv-contacts">
          {CONTACTS.map((c) => `${c.label}: ${c.value}`).join(' | ')}
        </p>
      </header>

      <section>
        <h2>Perfil Profissional</h2>
        <p>{PROFILE.about}</p>
      </section>

      <section>
        <h2>Experiência Profissional</h2>
        {EXPERIENCES.map((exp) => (
          <div key={exp.role} className="print-cv-item">
            <strong>{exp.role}</strong> — {exp.org} ({exp.when})
            <div>{exp.loc}</div>
            {exp.desc && <p>{exp.desc}</p>}
            <ul>
              {exp.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Formação Acadêmica &amp; Certificações</h2>
        {EDUCATION.map((ed) => (
          <div key={ed.title} className="print-cv-item">
            <strong>{ed.title}</strong> — {ed.meta}
            {ed.desc && <p>{ed.desc}</p>}
          </div>
        ))}
        {CERTIFICATIONS.map((c) => (
          <div key={c.title} className="print-cv-item">
            <strong>{c.title}</strong> ({c.meta}) — {c.desc}
          </div>
        ))}
      </section>

      <section>
        <h2>Competências</h2>
        {SKILL_CATEGORIES.map((cat) => (
          <div key={cat.title} className="print-cv-item">
            <strong>{cat.title}:</strong>{' '}
            {cat.items.map((s) => `${s.name} (${s.pct}%)`).join(', ')}
          </div>
        ))}
      </section>

      <section>
        <h2>FGA Holdings (Projeto Pessoal)</h2>
        {HOLDINGS.map((h) => (
          <div key={h.title} className="print-cv-item">
            <strong>{h.title}</strong> ({h.tag}) — {h.desc}
          </div>
        ))}
      </section>
    </div>
  );
}
