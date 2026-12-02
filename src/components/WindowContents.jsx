import React, { useState, useRef, useEffect } from 'react';
import {
  PROFILE,
  PRODUTOS,
  FEATURED_SYSTEMS,
  HOLDINGS,
  SKILL_CATEGORIES,
  EXPERIENCES,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  CONTACTS,
} from '../data/portfolioData';
import { XpIcon } from './XpIcons';
import { getFiemgDuration, getTotalExperienceYears, useLiveGitHubRepos } from '../utils/liveResume';

function ExplorerSidebar({ onOpenWindow, onPrintCV, currentId }) {
  return (
    <aside className="xp-explorer-sidebar">
      <div className="xp-task-box">
        <div className="xp-task-header">Links Favoritos</div>
        <div className="xp-task-body">
          <button type="button" className="xp-task-link" onClick={onPrintCV}>
            <XpIcon type="pdf" size={16} />
            <span>Baixar Currículo (PDF)</span>
          </button>
          <button type="button" className="xp-task-link" onClick={() => onOpenWindow('assistente')}>
            <XpIcon type="assistant" size={16} />
            <span>Abrir Assistente FGA</span>
          </button>
          <a
            className="xp-task-link"
            href="https://wa.me/5531997661377"
            target="_blank"
            rel="noopener noreferrer"
          >
            <XpIcon type="mail" size={16} />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="xp-task-box">
        <div className="xp-task-header">Outros Locais</div>
        <div className="xp-task-body">
          {[
            { id: 'perfil', label: 'Meu Perfil', icon: 'computer' },
            { id: 'produtos', label: 'FGA Produtos', icon: 'folder' },
            { id: 'holding', label: 'FGA Holdings', icon: 'network' },
            { id: 'experiencia', label: 'Experiência', icon: 'briefcase' },
            { id: 'formacao', label: 'Formação', icon: 'education' },
            { id: 'habilidades', label: 'Habilidades', icon: 'skills' },
            { id: 'contato', label: 'Contato', icon: 'mail' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`xp-task-link ${currentId === item.id ? 'is-current' : ''}`}
              onClick={() => onOpenWindow(item.id)}
            >
              <XpIcon type={item.icon} size={16} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="xp-task-box">
        <div className="xp-task-header">Detalhes</div>
        <div className="xp-task-body xp-task-details">
          <strong>Frederico G. Abreu</strong>
          <span>Contagem, MG</span>
          <span>PCD · CID F70</span>
          <span>Senac Minas (2027)</span>
        </div>
      </div>
    </aside>
  );
}

export function PerfilContent({ onOpenWindow, onPrintCV }) {
  const totalYears = getTotalExperienceYears();
  const liveStats = PROFILE.stats.map((st, i) =>
    i === 0 ? { ...st, value: `${totalYears}+` } : st
  );

  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="perfil" />
      <div className="xp-explorer-main">
        <div className="xp-hero-banner">
          <div className="xp-hero-photo-wrap">
            <img src="/frederico-perfil.jpg" alt={PROFILE.name} className="xp-hero-photo" />
            <div className="xp-quote-box">“{PROFILE.quote}”</div>
          </div>

          <div className="xp-hero-info">
            <div className="xp-badges-row">
              {PROFILE.badges.map((badge) => (
                <span key={badge} className="xp-badge">
                  {badge}
                </span>
              ))}
            </div>
            <p className="xp-greeting">Olá, sou</p>
            <h1>{PROFILE.name}</h1>
            <h2 className="xp-headline">{PROFILE.headline}</h2>
            <p className="xp-summary">{PROFILE.summary}</p>

            <div className="xp-pills-row">
              {PROFILE.pills.map((pill) => (
                <span key={pill} className="xp-pill">
                  {pill}
                </span>
              ))}
            </div>

            <div className="xp-btn-row">
              <button type="button" className="xp-btn xp-btn-primary" onClick={() => onOpenWindow('produtos')}>
                Conheça meu portfólio →
              </button>
              <button type="button" className="xp-btn" onClick={onPrintCV}>
                Baixar Currículo ↓
              </button>
              <a
                className="xp-btn"
                href="https://wa.me/5531997661377"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="xp-stats-grid">
          {liveStats.map((st) => (
            <div key={st.label} className="xp-stat-card">
              <strong>{st.value}</strong>
              <span>{st.label}</span>
            </div>
          ))}
        </div>

        <fieldset className="xp-fieldset">
          <legend>Sobre mim — Perfil profissional</legend>
          <p className="xp-prose">{PROFILE.about}</p>
        </fieldset>

        <fieldset className="xp-fieldset">
          <legend>Conquistas &amp; Destaques</legend>
          <ol className="xp-achievements-list">
            {ACHIEVEMENTS.map((item, idx) => (
              <li key={idx}>
                <span className="xp-ach-num">0{idx + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </fieldset>
      </div>
    </div>
  );
}

export function ProdutosContent({ onOpenWindow, onPrintCV }) {
  const { repos, syncedAt } = useLiveGitHubRepos();
  const knownUrls = new Set(PRODUTOS.map((p) => (p.url || '').replace(/\/$/, '').toLowerCase()));
  const extraRepos = repos.filter(
    (r) =>
      !knownUrls.has((r.url || '').replace(/\/$/, '').toLowerCase()) &&
      !knownUrls.has((r.repoUrl || '').replace(/\/$/, '').toLowerCase())
  );

  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="produtos" />
      <div className="xp-explorer-main">
        <div className="xp-section-head">
          <div className="xp-fga-head">
            <img src="/icone-fga.png" alt="FGA Holding" className="xp-fga-icon" />
            <div>
              <h2>FGA Holding — Nossos Produtos</h2>
              <p>
                Soluções inovadoras para transformar ideias em realidade
                {syncedAt ? ' · Sincronizado ao vivo com GitHub.' : '.'}
              </p>
            </div>
          </div>
          <div className="xp-btn-row">
            <a
              href="https://github.com/FREDTECHSYSTEMS?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn xp-btn-primary"
            >
              GitHub (Mais Produtos) ↗
            </a>
            <button type="button" className="xp-btn" onClick={() => onOpenWindow('holding')}>
              Ver FGA Holdings →
            </button>
          </div>
        </div>

        <div className="xp-cards-grid">
          {PRODUTOS.map((prod) => (
            <div key={prod.id} className="xp-card">
              <div className="xp-card-top">
                <span className="xp-tag" style={{ backgroundColor: prod.color }}>
                  {prod.tag}
                </span>
                <h3>{prod.title}</h3>
                <p>{prod.desc}</p>
              </div>
              {prod.url ? (
                <a
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="xp-btn xp-btn-primary xp-btn-sm"
                >
                  {prod.cta} ↗
                </a>
              ) : (
                <button
                  type="button"
                  className="xp-btn xp-btn-sm"
                  onClick={() => onOpenWindow('holding')}
                >
                  {prod.cta} →
                </button>
              )}
            </div>
          ))}
          {extraRepos.map((repo) => (
            <div key={repo.id} className="xp-card">
              <div className="xp-card-top">
                <span className="xp-tag" style={{ backgroundColor: '#007aff' }}>
                  {repo.language || 'GitHub Ao Vivo'}
                </span>
                <h3>{repo.name}</h3>
                <p>{repo.desc}</p>
              </div>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="xp-btn xp-btn-primary xp-btn-sm"
              >
                Abrir projeto ↗
              </a>
            </div>
          ))}
        </div>

        <fieldset className="xp-fieldset">
          <legend>Sistemas Online em Destaque</legend>
          <div className="xp-pills-row">
            {FEATURED_SYSTEMS.map((sys) => (
              <a
                key={sys.name}
                href={sys.url}
                target="_blank"
                rel="noopener noreferrer"
                className="xp-sys-tag"
                style={{ textDecoration: 'none' }}
              >
                🚀 {sys.name} ↗
              </a>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}

export function HoldingContent({ onOpenWindow, onPrintCV }) {
  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="holding" />
      <div className="xp-explorer-main">
        <div className="xp-section-head">
          <div>
            <h2>FGA Holdings — Projeto em Construção</h2>
            <p>
              Estruturação planejada de uma holding própria, organizada em quatro frentes de atuação: tecnologia,
              talentos e criatividade, impacto social e finanças.
            </p>
          </div>
        </div>

        <div className="xp-cards-grid xp-cards-2col">
          {HOLDINGS.map((item) => (
            <fieldset key={item.title} className="xp-fieldset xp-holding-box">
              <legend>{item.tag}</legend>
              <h3>{item.title}</h3>
              <div className="xp-meta">{item.meta}</div>
              <p className="xp-prose">{item.desc}</p>
            </fieldset>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienciaContent({ onOpenWindow, onPrintCV }) {
  const fiemgDuration = getFiemgDuration();
  const totalYears = getTotalExperienceYears();

  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="experiencia" />
      <div className="xp-explorer-main">
        <div className="xp-section-head">
          <div>
            <h2>Experiência Profissional</h2>
            <p>Mais de {totalYears} anos de atuação em atendimento ao público e suporte administrativo (atualizado em tempo real).</p>
          </div>
        </div>

        {EXPERIENCES.map((exp, idx) => (
          <fieldset key={exp.role} className="xp-fieldset xp-exp-box">
            <legend>
              {exp.when} ({idx === 0 ? fiemgDuration : exp.duration})
            </legend>
            <h3>{exp.role}</h3>
            <div className="xp-meta">{exp.org}</div>
            <div className="xp-loc">{exp.loc}</div>
            {exp.desc && <p className="xp-prose">{exp.desc}</p>}
            <ul className="xp-bullets">
              {exp.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}

export function FormacaoContent({ onOpenWindow, onPrintCV }) {
  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="formacao" />
      <div className="xp-explorer-main">
        <div className="xp-section-head">
          <div>
            <h2>Formação Acadêmica &amp; Certificações</h2>
            <p>Graduação concluída em RH, Técnico em Desenvolvimento de Sistemas em andamento e qualificações.</p>
          </div>
        </div>

        <div className="xp-cards-grid xp-cards-2col">
          {EDUCATION.map((ed) => (
            <fieldset key={ed.title} className="xp-fieldset xp-edu-box">
              <legend>{ed.tag}</legend>
              <h3>{ed.title}</h3>
              <div className="xp-meta">{ed.meta}</div>
              {ed.desc && <p className="xp-prose">{ed.desc}</p>}
            </fieldset>
          ))}
        </div>

        <div className="xp-section-head" style={{ marginTop: 14 }}>
          <div>
            <h2>Certificações Complementares</h2>
          </div>
        </div>

        {CERTIFICATIONS.map((cert) => (
          <fieldset key={cert.title} className="xp-fieldset">
            <legend>{cert.tag}</legend>
            <h3>{cert.title}</h3>
            <div className="xp-meta">{cert.meta}</div>
            <p className="xp-prose">{cert.desc}</p>
          </fieldset>
        ))}
      </div>
    </div>
  );
}

export function HabilidadesContent({ onOpenWindow, onPrintCV }) {
  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="habilidades" />
      <div className="xp-explorer-main">
        <div className="xp-section-head">
          <div>
            <h2>Competências &amp; Idiomas</h2>
            <p>Barras de proficiência estilo FREDTECH OS.</p>
          </div>
        </div>

        <div className="xp-skills-stack">
          {SKILL_CATEGORIES.map((cat) => (
            <fieldset key={cat.title} className="xp-fieldset">
              <legend>{cat.title}</legend>
              <div className="xp-skill-list">
                {cat.items.map((skill) => (
                  <div key={skill.name} className="xp-skill-row">
                    <div className="xp-skill-top">
                      <span>{skill.name}</span>
                      <strong>{skill.pct}%</strong>
                    </div>
                    <div className="xp-progress-track">
                      <div className="xp-progress-fill" style={{ width: `${skill.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContatoContent({ onOpenWindow, onPrintCV }) {
  return (
    <div className="xp-explorer-layout">
      <ExplorerSidebar onOpenWindow={onOpenWindow} onPrintCV={onPrintCV} currentId="contato" />
      <div className="xp-explorer-main">
        <div className="xp-section-head">
          <div>
            <h2>Suporte &amp; Contato</h2>
            <p>Escolha o canal de sua preferência para falar com Frederico Goulart Abreu.</p>
          </div>
        </div>

        <div className="xp-cards-grid xp-cards-2col">
          {CONTACTS.map((c) => (
            <fieldset key={c.label} className="xp-fieldset xp-contact-box">
              <legend>{c.label}</legend>
              <div className="xp-contact-val">{c.value}</div>
              {c.href ? (
                <a
                  className="xp-btn xp-btn-primary xp-btn-sm"
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noopener noreferrer' : undefined}
                >
                  {c.action} →
                </a>
              ) : (
                <div className="xp-meta">{c.action}</div>
              )}
            </fieldset>
          ))}
        </div>

        <div className="xp-footer-brand">
          <img
            src="/logo-pessoal.png"
            alt="Frederico Goulart Abreu"
            className="xp-footer-logo"
          />
          <span>© 2026 Frederico Goulart Abreu · FGA Holding. Todos os direitos reservados.</span>
        </div>
      </div>
    </div>
  );
}

export function AssistenteContent({ onOpenWindow, onPrintCV }) {
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Olá! Eu sou o Assistente da FGA Holding (FREDTECH OS). Clique em um atalho abaixo ou digite sua pergunta!',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  const classifyQuery = (query) => {
    const q = query.toLowerCase();
    if (q.includes('produto') || q.includes('holding') || q.includes('nexus') || q.includes('vertex') || q.includes('empresa')) return 'produtos';
    if (q.includes('projeto') || q.includes('sistema') || q.includes('tecnologia') || q.includes('program')) return 'projetos';
    if (q.includes('curriculo') || q.includes('currículo') || q.includes('pdf') || q.includes('baixar') || q.includes('cv')) return 'curriculo';
    if (q.includes('contato') || q.includes('whats') || q.includes('email') || q.includes('e-mail') || q.includes('telefone') || q.includes('falar') || q.includes('linkedin')) return 'contato';
    if (q.includes('experi') || q.includes('fiemg') || q.includes('aec') || q.includes('trabalh')) return 'experiencia';
    if (q.includes('forma') || q.includes('faculdade') || q.includes('senac') || q.includes('unopar') || q.includes('curso') || q.includes('estudo')) return 'formacao';
    if (q.includes('habilidade') || q.includes('compet') || q.includes('idioma') || q.includes('ingl')) return 'habilidades';
    if (q.includes('pcd') || q.includes('laudo') || q.includes('cid')) return 'pcd';
    return 'default';
  };

  const buildReply = (type) => {
    switch (type) {
      case 'produtos':
        return {
          text: 'A FGA Holding reúne: FREDTECH EDUCACIONAL, Plena Med, FREDTECH ERP, FREDTECH SUITE, Bros Verse e Movimente-se.',
          actionLabel: 'Abrir pasta FGA Produtos',
          action: () => onOpenWindow('produtos'),
        };
      case 'projetos':
        return {
          text: 'Sistemas em destaque: FREDTECH PDFSUITE, Nexus Escolar (SGE), Inventa ERP e Cognit AI, além das 4 empresas da FGA Holdings.',
          actionLabel: 'Abrir FGA Holdings',
          action: () => onOpenWindow('holding'),
        };
      case 'curriculo':
        return {
          text: 'Você pode imprimir ou salvar o currículo completo em PDF agora mesmo.',
          actionLabel: 'Salvar / Imprimir Currículo (PDF)',
          action: onPrintCV,
        };
      case 'contato':
        return {
          text: 'WhatsApp: (31) 99766-1377 · E-mail: fgoulartabreu@outlook.com · LinkedIn disponível na janela de Contato.',
          actionLabel: 'Abrir janela Contato',
          action: () => onOpenWindow('contato'),
        };
      case 'experiencia':
        return {
          text: 'Mais de 7 anos de experiência: Auxiliar de Secretaria Escolar na FIEMG (desde Nov/2021) e AeC Contact Center TIM BKO (2 anos e 5 meses).',
          actionLabel: 'Abrir Experiência',
          action: () => onOpenWindow('experiencia'),
        };
      case 'formacao':
        return {
          text: 'Graduado em Gestão de RH (UNOPAR) e cursando Técnico em Desenvolvimento de Sistemas no Senac Minas (2027), além de cursos no IFSULDEMINAS.',
          actionLabel: 'Abrir Formação',
          action: () => onOpenWindow('formacao'),
        };
      case 'habilidades':
        return {
          text: 'Competências em Atendimento ao Público (90%), Rotinas Administrativas (88%), Organização de Processos (85%), RH (80%) e TI.',
          actionLabel: 'Abrir Habilidades',
          action: () => onOpenWindow('habilidades'),
        };
      case 'pcd':
        return {
          text: 'Profissional PCD (CID F70 — Deficiência Intelectual Leve), graduado em RH e em transição para Desenvolvimento de Sistemas.',
          actionLabel: 'Abrir Meu Perfil',
          action: () => onOpenWindow('perfil'),
        };
      default:
        return {
          text: 'Posso apresentar os produtos da FGA Holding, projetos, experiências na FIEMG/AeC, formação acadêmica ou abrir os canais de contato.',
          actionLabel: 'Abrir Meu Perfil',
          action: () => onOpenWindow('perfil'),
        };
    }
  };

  const sendMessage = (userText, presetType = null) => {
    const type = presetType || classifyQuery(userText);
    const reply = buildReply(type);
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: userText },
      { from: 'bot', ...reply },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setInputValue('');
    sendMessage(trimmed);
  };

  return (
    <div className="xp-msn-layout">
      <div className="xp-msn-header">
        <img src="/mascote-fga.jpg" alt="Mascote FGA Holding" className="xp-msn-avatar" />
        <div>
          <strong>Assistente FGA Holding (Online)</strong>
          <p>IA do Portfólio de Frederico Goulart Abreu</p>
        </div>
      </div>

      <div className="xp-msn-quick">
        <button type="button" className="xp-btn xp-btn-sm" onClick={() => sendMessage('Conhecer meus produtos', 'produtos')}>
          Produtos
        </button>
        <button type="button" className="xp-btn xp-btn-sm" onClick={() => sendMessage('Ver meus projetos', 'projetos')}>
          Projetos
        </button>
        <button type="button" className="xp-btn xp-btn-sm" onClick={() => sendMessage('Baixar meu currículo', 'curriculo')}>
          Currículo PDF
        </button>
        <button type="button" className="xp-btn xp-btn-sm" onClick={() => sendMessage('Falar comigo', 'contato')}>
          Contato
        </button>
      </div>

      <div className="xp-msn-log" ref={logRef} aria-live="polite">
        {messages.map((m, idx) => (
          <div key={idx} className={`xp-msn-msg ${m.from === 'user' ? 'is-user' : 'is-bot'}`}>
            <div className="xp-msn-sender">
              {m.from === 'user' ? 'Você diz:' : 'Assistente FGA diz:'}
            </div>
            <div className="xp-msn-text">{m.text}</div>
            {m.action && (
              <button type="button" className="xp-msn-link" onClick={m.action}>
                {m.actionLabel} →
              </button>
            )}
          </div>
        ))}
      </div>

      <form className="xp-msn-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="xp-input"
          placeholder="Digite sua pergunta sobre Frederico ou a FGA Holding..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="xp-btn xp-btn-primary">
          Enviar
        </button>
      </form>
    </div>
  );
}
