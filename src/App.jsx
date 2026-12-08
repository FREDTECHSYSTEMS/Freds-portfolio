import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  PROFILE,
  PRODUTOS,
  HOLDINGS,
  SKILL_CATEGORIES,
  EXPERIENCES,
  EDUCATION,
  CERTIFICATIONS,
  CONTACTS,
  PROJECT_CATEGORIES,
  GAMES_SHOWCASE,
} from './data/portfolioData';
import {
  HomeIcon,
  UserIcon,
  LayersIcon,
  BriefcaseIcon,
  CodeBracketIcon,
  EnvelopeIcon,
  MoonIcon,
  SunIcon,
  ChevronDownIcon,
  RocketLaunchIcon,
  TargetIcon,
  LaptopIcon,
  AcademicCapIcon,
  HeartPulseIcon,
  GamepadIcon,
  BookOpenIcon,
  RefreshArrowsIcon,
  BotIcon,
  ScissorsIcon,
  ChartBarIcon,
  SoccerBallIcon,
  SwordsIcon,
  PizzaIcon,
  StorefrontIcon,
  ArrowTopRightOnSquareIcon,
  DocumentTextIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from './components/HeroIcons';
import PrintableCV from './components/PrintableCV';
import { getFiemgDuration, getTotalExperienceYears, useLiveGitHubRepos } from './utils/liveResume';
import { LANGUAGES, TRANSLATIONS } from './data/translations';

function renderProjectIcon(iconName, size = 20) {
  switch (iconName) {
    case 'brand-f':
      return (
        <img
          src="/icone-fga.png"
          alt=""
          className="ft-mini-brand-ico"
          style={{ width: size + 4, height: size + 4 }}
        />
      );
    case 'laptop':
      return <LaptopIcon size={size} />;
    case 'layers':
      return <LayersIcon size={size} />;
    case 'academic':
      return <AcademicCapIcon size={size} />;
    case 'book':
      return <BookOpenIcon size={size} />;
    case 'heart':
      return <HeartPulseIcon size={size} />;
    case 'refresh':
      return <RefreshArrowsIcon size={size} />;
    case 'bot':
      return <BotIcon size={size} />;
    case 'gamepad':
      return <GamepadIcon size={size} />;
    case 'scissors':
      return <ScissorsIcon size={size} />;
    case 'chart':
      return <ChartBarIcon size={size} />;
    case 'soccer':
      return <SoccerBallIcon size={size} />;
    case 'swords':
      return <SwordsIcon size={size} />;
    case 'pizza':
      return <PizzaIcon size={size} />;
    case 'storefront':
      return <StorefrontIcon size={size} />;
    default:
      return <LayersIcon size={size} />;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  const [lightMode, setLightMode] = useState(() => {
    try {
      return localStorage.getItem('ft-theme') === 'light';
    } catch {
      return false;
    }
  });
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('ft-lang');
      return saved && TRANSLATIONS[saved] ? saved : 'PT';
    } catch {
      return 'PT';
    }
  });
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [isIntroFading, setIsIntroFading] = useState(false);
  const [isIntroMuted, setIsIntroMuted] = useState(true);
  const introVideoRef = useRef(null);
  const langMenuRef = useRef(null);

  const { repos } = useLiveGitHubRepos();
  const totalYears = Math.max(8, getTotalExperienceYears());
  const fiemgDuration = getFiemgDuration();
  const publicProjectCount = repos.length > 0 ? repos.length : 16;
  const t = TRANSLATIONS[lang] || TRANSLATIONS.PT;

  useEffect(() => {
    try {
      localStorage.setItem('ft-theme', lightMode ? 'light' : 'dark');
    } catch {
      // ignore storage errors
    }
  }, [lightMode]);

  useEffect(() => {
    try {
      localStorage.setItem('ft-lang', lang);
    } catch {
      // ignore storage errors
    }
    const found = LANGUAGES.find((l) => l.code === lang);
    if (found) {
      document.documentElement.lang = found.htmlLang;
    }
  }, [lang]);

  useEffect(() => {
    if (!isLangMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isLangMenuOpen]);

  const finishIntro = useCallback(() => {
    setIsIntroFading((already) => {
      if (already) return already;
      setTimeout(() => {
        setShowIntro(false);
        setIsIntroFading(false);
      }, 600);
      return true;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showIntro && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) {
        finishIntro();
      } else if (e.key === 'Escape') {
        if (isLangMenuOpen) setIsLangMenuOpen(false);
        else if (activeSection) setActiveSection(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIntro, finishIntro, activeSection, isLangMenuOpen]);

  const handlePrintCV = useCallback(() => {
    window.print();
  }, []);

  const renderModalContent = () => {
    switch (activeSection) {
      case 'sobre':
        return (
          <div className="ft-modal-stack">
            <div className="ft-modal-profile-head">
              <img
                src="/frederico-perfil.jpg"
                alt={PROFILE.name}
                className="ft-modal-avatar"
              />
              <div>
                <h3>{PROFILE.name}</h3>
                <p className="ft-modal-role">{PROFILE.headline}</p>
                <div className="ft-modal-badges">
                  {PROFILE.badges.map((b) => (
                    <span key={b} className="ft-badge-pill">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="ft-modal-text">{PROFILE.about}</p>

            <div className="ft-modal-subgrid">
              {HOLDINGS.map((h) => (
                <div key={h.title} className="ft-modal-card">
                  <span className="ft-card-tag">{h.tag}</span>
                  <h4>{h.title}</h4>
                  <p>{h.desc}</p>
                </div>
              ))}
            </div>

            <div className="ft-modal-footer-actions">
              <button type="button" className="ft-btn-primary" onClick={handlePrintCV}>
                <DocumentTextIcon size={17} />
                <span>{t.downloadCv}</span>
              </button>
            </div>
          </div>
        );

      case 'projetos':
        return (
          <div className="ft-modal-projects-grid">
            {PRODUTOS.map((prod) => (
              <div key={prod.id} className="ft-modal-card">
                <div className="ft-card-top">
                  <span className="ft-card-tag">{prod.tag}</span>
                </div>
                <h4>{prod.title}</h4>
                <p>{prod.desc}</p>
                <div className="ft-tech-row">
                  {prod.tech.map((tech) => (
                    <span key={tech} className="ft-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-card-link"
                >
                  <span>{prod.cta}</span>
                  <ArrowTopRightOnSquareIcon size={14} />
                </a>
              </div>
            ))}
          </div>
        );

      case 'experiencia':
        return (
          <div className="ft-modal-stack">
            <div className="ft-timeline">
              {EXPERIENCES.map((exp, idx) => (
                <div key={exp.role} className="ft-modal-card">
                  <div className="ft-exp-head">
                    <div>
                      <h4>{exp.role}</h4>
                      <span className="ft-exp-org">{exp.org}</span>
                    </div>
                    <span className="ft-card-tag">
                      {exp.when} · {idx === 0 ? fiemgDuration : exp.duration}
                    </span>
                  </div>
                  {exp.desc && <p>{exp.desc}</p>}
                  <ul className="ft-exp-list">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="ft-modal-subtitle">{t.educationTitle}</h3>
            <div className="ft-modal-subgrid">
              {[...EDUCATION, ...CERTIFICATIONS].map((ed) => (
                <div key={ed.title} className="ft-modal-card">
                  <span className="ft-card-tag">{ed.tag}</span>
                  <h4>{ed.title}</h4>
                  <span className="ft-exp-org">{ed.meta}</span>
                  {ed.desc && <p>{ed.desc}</p>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'competencias':
        return (
          <div className="ft-modal-subgrid">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="ft-modal-card">
                <h4>{cat.title}</h4>
                <div className="ft-skill-list">
                  {cat.items.map((sk) => (
                    <div key={sk.name} className="ft-skill-row">
                      <div className="ft-skill-meta">
                        <span>{sk.name}</span>
                        <strong>{sk.pct}%</strong>
                      </div>
                      <div className="ft-skill-bar">
                        <div className="ft-skill-fill" style={{ width: `${sk.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'contato':
        return (
          <div className="ft-modal-subgrid">
            {CONTACTS.map((c) => (
              <div key={c.label} className="ft-modal-card">
                <span className="ft-card-tag">{c.label}</span>
                <h4>{c.value}</h4>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    className="ft-card-link"
                  >
                    <span>{c.action}</span>
                    <ArrowTopRightOnSquareIcon size={14} />
                  </a>
                ) : (
                  <p>{c.action}</p>
                )}
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  const MODAL_TITLES = {
    sobre: t.navAbout,
    projetos: t.navProjects,
    experiencia: t.navExperience,
    competencias: t.navSkills,
    contato: t.navContact,
  };

  return (
    <>
      <div className={`ft-portfolio-root ${lightMode ? 'is-light-mode' : ''}`}>
        {/* Fundo tech com brilhos sutis em azul e ciano */}
        <div className="ft-ambient-bg" aria-hidden="true">
          <div className="ft-glow-orb ft-glow-1" />
          <div className="ft-glow-orb ft-glow-2" />
          <div className="ft-glow-orb ft-glow-3" />
          <div className="ft-grid-pattern" />
        </div>

        {/* Container principal */}
        <div className="ft-shell">
          {/* 1. Barra Superior de Navegação */}
          <header className="ft-navbar" role="navigation" aria-label="Navegação principal">
            <button
              type="button"
              className="ft-brand-logo-btn"
              onClick={() => setActiveSection(null)}
              title="FREDTECH Solutions — Início"
            >
              <img
                src="/logo-fredtech-solutions.png"
                alt="FREDTECH Solutions"
                className="ft-brand-logo-img"
              />
            </button>

            <nav className="ft-nav-links" aria-label="Seções do portfólio">
              <button
                type="button"
                className={`ft-nav-item ${!activeSection ? 'is-active' : ''}`}
                onClick={() => setActiveSection(null)}
              >
                <HomeIcon size={16} />
                <span>{t.navHome}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeSection === 'sobre' ? 'is-active' : ''}`}
                onClick={() => setActiveSection('sobre')}
              >
                <UserIcon size={16} />
                <span>{t.navAbout}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeSection === 'projetos' ? 'is-active' : ''}`}
                onClick={() => setActiveSection('projetos')}
              >
                <LayersIcon size={16} />
                <span>{t.navProjects}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeSection === 'experiencia' ? 'is-active' : ''}`}
                onClick={() => setActiveSection('experiencia')}
              >
                <BriefcaseIcon size={16} />
                <span>{t.navExperience}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeSection === 'competencias' ? 'is-active' : ''}`}
                onClick={() => setActiveSection('competencias')}
              >
                <CodeBracketIcon size={16} />
                <span>{t.navSkills}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeSection === 'contato' ? 'is-active' : ''}`}
                onClick={() => setActiveSection('contato')}
              >
                <EnvelopeIcon size={16} />
                <span>{t.navContact}</span>
              </button>
            </nav>

            <div className="ft-nav-controls">
              <button
                type="button"
                className="ft-circle-ctrl"
                onClick={() => setLightMode((v) => !v)}
                aria-label={lightMode ? t.themeToDark : t.themeToLight}
                title={lightMode ? t.themeToDark : t.themeToLight}
              >
                {lightMode ? <MoonIcon size={16} /> : <SunIcon size={16} />}
              </button>

              <div className="ft-lang-wrap" ref={langMenuRef}>
                <button
                  type="button"
                  className={`ft-lang-btn ${isLangMenuOpen ? 'is-open' : ''}`}
                  onClick={() => setIsLangMenuOpen((v) => !v)}
                  aria-label={t.langMenuLabel}
                  aria-expanded={isLangMenuOpen}
                  aria-haspopup="listbox"
                  title={t.langMenuLabel}
                >
                  <span>{lang}</span>
                  <ChevronDownIcon size={13} />
                </button>

                {isLangMenuOpen && (
                  <div className="ft-lang-dropdown" role="listbox" aria-label={t.langMenuLabel}>
                    {LANGUAGES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={lang === item.code}
                        className={`ft-lang-option ${lang === item.code ? 'is-selected' : ''}`}
                        onClick={() => {
                          setLang(item.code);
                          setIsLangMenuOpen(false);
                        }}
                      >
                        <strong>{item.code}</strong>
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* 2. Hero Banner Principal */}
          <section className="ft-hero-banner" aria-label="Apresentação">
            <div className="ft-hero-glow-arc" aria-hidden="true" />

            {/* Esquerda: Nome, Headline, Subtítulo e CTAs */}
            <div className="ft-hero-content">
              <p className="ft-hero-eyebrow">FREDERICO GOULART ABREU</p>

              <h1 className="ft-hero-headline">
                {t.heroTitleBefore}
                <span className="ft-accent-cyan">{t.heroTitleAccent1}</span>
                {t.heroTitleMid}
                <span className="ft-accent-cyan">{t.heroTitleAccent2}</span>
              </h1>

              <p className="ft-hero-subtitle">
                {t.heroSubLine1}
                <br />
                {t.heroSubLine2}
              </p>

              <div className="ft-hero-actions">
                <button
                  type="button"
                  className="ft-btn-primary"
                  onClick={() => setActiveSection('projetos')}
                >
                  <RocketLaunchIcon size={17} />
                  <span>{t.ctaProjects}</span>
                </button>
                <button
                  type="button"
                  className="ft-btn-outline"
                  onClick={() => setActiveSection('contato')}
                >
                  <EnvelopeIcon size={17} />
                  <span>{t.ctaContact}</span>
                </button>
              </div>
            </div>

            {/* Centro-Direita: Retrato com estúdio e marca FREDTECH Solutions */}
            <div className="ft-hero-stage">
              <div className="ft-stage-backdrop" aria-hidden="true">
                <img
                  src="/logo-fredtech-solutions.png"
                  alt=""
                  className="ft-stage-watermark"
                />
              </div>

              <div
                className="ft-portrait-frame"
                onClick={() => setActiveSection('sobre')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveSection('sobre');
                }}
                title="Clique para abrir Sobre mim"
              >
                <img
                  src="/frederico-perfil.jpg"
                  alt="Frederico Goulart Abreu"
                  className="ft-portrait-photo"
                  decoding="async"
                />
              </div>
            </div>

            {/* Direita: 4 Cards Verticais de Métricas */}
            <aside className="ft-hero-stats" aria-label="Indicadores principais">
              <button
                type="button"
                className="ft-stat-card"
                onClick={() => setActiveSection('projetos')}
              >
                <span className="ft-stat-icon-circle">
                  <CodeBracketIcon size={18} />
                </span>
                <div className="ft-stat-text">
                  <strong>{publicProjectCount}</strong>
                  <span>{t.statProjectsLabel}</span>
                </div>
              </button>

              <button
                type="button"
                className="ft-stat-card"
                onClick={() => setActiveSection('sobre')}
              >
                <span className="ft-stat-icon-circle">
                  <LayersIcon size={18} />
                </span>
                <div className="ft-stat-text">
                  <strong>5</strong>
                  <span>{t.statAreasLabel}</span>
                </div>
              </button>

              <button
                type="button"
                className="ft-stat-card"
                onClick={() => setActiveSection('experiencia')}
              >
                <span className="ft-stat-icon-circle">
                  <RocketLaunchIcon size={18} />
                </span>
                <div className="ft-stat-text">
                  <strong>+{totalYears}</strong>
                  <span>{t.statExpLabel}</span>
                </div>
              </button>

              <button
                type="button"
                className="ft-stat-card"
                onClick={() => setActiveSection('competencias')}
              >
                <span className="ft-stat-icon-circle">
                  <TargetIcon size={18} />
                </span>
                <div className="ft-stat-text">
                  <strong>100%</strong>
                  <span>{t.statFocusLabel}</span>
                </div>
              </button>
            </aside>
          </section>

          {/* 3. Seção: Projetos e soluções em destaque */}
          <section className="ft-projects-section" aria-label={t.featuredTitle}>
            <div className="ft-section-header">
              <span className="ft-section-icon">
                <LayersIcon size={28} />
              </span>
              <div>
                <h2>{t.featuredTitle}</h2>
                <p>{t.featuredSub}</p>
              </div>
            </div>

            <div className="ft-categories-grid">
              {PROJECT_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className={`ft-cat-card ft-accent-${category.accent}`}
                >
                  <div className="ft-cat-header">
                    <span className="ft-cat-icon">
                      {renderProjectIcon(category.icon, 20)}
                    </span>
                    <h3>{t.categories[category.id] || category.titlePt}</h3>
                  </div>

                  <div className={`ft-cat-items ft-layout-${category.layout}`}>
                    {category.items.map((item) => (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`ft-proj-btn ${
                          category.layout === 'featured' ? 'is-featured' : ''
                        } ${category.layout === 'grid2x2' ? 'is-compact' : ''}`}
                      >
                        <span className="ft-proj-ico">
                          {renderProjectIcon(
                            item.icon,
                            category.layout === 'featured'
                              ? 26
                              : category.layout === 'grid2x2'
                                ? 18
                                : 21
                          )}
                        </span>
                        <span className="ft-proj-label">
                          <strong>{item.title}</strong>
                          {item.subtitle && <small>{item.subtitle}</small>}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Faixa Horizontal: Games & Entretenimento */}
          <section className="ft-games-strip" aria-label={t.gamesTitle}>
            <div className="ft-games-intro">
              <span className="ft-games-badge-ico">
                <GamepadIcon size={26} />
              </span>
              <div>
                <h3>{t.gamesTitle}</h3>
                <p>{t.gamesSub}</p>
              </div>
            </div>

            <div className="ft-games-divider" aria-hidden="true" />

            <div className="ft-games-list">
              {GAMES_SHOWCASE.map((game) => (
                <a
                  key={game.id}
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-game-tile"
                  style={{ '--tile-accent': game.accent }}
                >
                  <span className="ft-game-tile-ico">
                    {renderProjectIcon(game.icon, 24)}
                  </span>
                  <span className="ft-game-tile-name">{game.title}</span>
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* Modal Moderno FREDTECH Solutions para Seções */}
        {activeSection && (
          <div
            className="ft-modal-backdrop"
            onClick={() => setActiveSection(null)}
            role="dialog"
            aria-modal="true"
            aria-label={MODAL_TITLES[activeSection]}
          >
            <div className="ft-modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="ft-modal-header">
                <h2>{MODAL_TITLES[activeSection]}</h2>
                <button
                  type="button"
                  className="ft-modal-close"
                  onClick={() => setActiveSection(null)}
                  aria-label={t.close}
                >
                  ✕
                </button>
              </div>
              <div className="ft-modal-body">{renderModalContent()}</div>
            </div>
          </div>
        )}
      </div>

      {/* Vídeo de Abertura em tela cheia */}
      {showIntro && (
        <div
          className={`vista-intro-overlay ${isIntroFading ? 'is-fading' : ''}`}
          role="dialog"
          aria-label="Abertura FREDTECH Solutions"
        >
          <video
            ref={introVideoRef}
            className="vista-intro-video"
            src="/abertura-vista.mp4?v=3"
            autoPlay
            muted={isIntroMuted}
            playsInline
            preload="metadata"
            onEnded={finishIntro}
            onError={finishIntro}
          />
          <div className="vista-intro-controls">
            <button
              type="button"
              className="vista-intro-btn"
              onClick={() => {
                setIsIntroMuted((prev) => {
                  const next = !prev;
                  if (introVideoRef.current) {
                    introVideoRef.current.muted = next;
                  }
                  return next;
                });
              }}
            >
              {isIntroMuted ? (
                <>
                  <SpeakerXMarkIcon size={15} /> {t.introUnmute}
                </>
              ) : (
                <>
                  <SpeakerWaveIcon size={15} /> {t.introMuted}
                </>
              )}
            </button>
            <button
              type="button"
              className="vista-intro-btn vista-intro-skip"
              onClick={finishIntro}
            >
              {t.introSkip}
            </button>
          </div>
        </div>
      )}

      <PrintableCV />
    </>
  );
}
