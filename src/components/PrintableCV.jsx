import React, { useState, useEffect } from 'react';
import {
  PROFILE,
  PRODUTOS,
  EXPERIENCES,
  EDUCATION,
  CERTIFICATIONS,
  SKILL_CATEGORIES,
  HOLDINGS,
  CONTACTS,
} from '../data/portfolioData';
import {
  getFiemgDuration,
  getTotalExperienceYears,
  useLiveGitHubRepos,
} from '../utils/liveResume';

export default function PrintableCV() {
  const [now, setNow] = useState(() => new Date());
  const { repos, syncedAt } = useLiveGitHubRepos();

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const fiemgDuration = getFiemgDuration(now);
  const totalYears = getTotalExperienceYears(now);
  const formattedDate = now.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Combina sistemas oficiais + repositórios ao vivo do GitHub sem duplicar URLs
  const knownUrls = new Set(PRODUTOS.map((p) => (p.url || '').replace(/\/$/, '').toLowerCase()));
  const extraLiveRepos = repos.filter(
    (r) => !knownUrls.has((r.url || '').replace(/\/$/, '').toLowerCase()) &&
           !knownUrls.has((r.repoUrl || '').replace(/\/$/, '').toLowerCase())
  );

  return (
    <div className="print-cv" aria-hidden="true">
      <header className="print-cv-header">
        <h1>{PROFILE.name}</h1>
        <p className="print-cv-sub">{PROFILE.headline}</p>
        <p className="print-cv-meta">
          {PROFILE.badges.join(' · ')} · {totalYears}+ anos de experiência
        </p>
        <p className="print-cv-contacts">
          {CONTACTS.map((c) => `${c.label}: ${c.value}`).join(' | ')}
        </p>
        <p className="print-cv-meta">
          Atualizado em tempo real em {formattedDate} às {formattedTime}
          {syncedAt ? ' · Sincronizado ao vivo com GitHub (@FREDTECHSYSTEMS)' : ''}
        </p>
      </header>

      <section>
        <h2>Perfil Profissional</h2>
        <p>{PROFILE.about}</p>
      </section>

      <section>
        <h2>Experiência Profissional</h2>
        {EXPERIENCES.map((exp, idx) => {
          const duration = idx === 0 ? fiemgDuration : exp.duration;
          return (
            <div key={exp.role} className="print-cv-item">
              <strong>{exp.role}</strong> — {exp.org} ({exp.when} · {duration})
              <div>{exp.loc}</div>
              {exp.desc && <p>{exp.desc}</p>}
              <ul>
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          );
        })}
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
        <h2>Sistemas &amp; Projetos Publicados (Tempo Real)</h2>
        {PRODUTOS.map((p) => (
          <div key={p.id} className="print-cv-item">
            <strong>{p.title}</strong> ({p.tag}) — {p.desc}
            {p.url && <div>Link: {p.url}</div>}
          </div>
        ))}
        {extraLiveRepos.map((r) => (
          <div key={r.id} className="print-cv-item">
            <strong>{r.name}</strong> {r.language ? `(${r.language})` : ''} — {r.desc}
            <div>Link: {r.url}</div>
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
