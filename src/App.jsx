import React, { useState, useCallback, useEffect, useRef } from 'react';
import { WINDOWS_CONFIG, PROJECT_CATEGORIES, GAMES_SHOWCASE } from './data/portfolioData';
import { XpIcon } from './components/XpIcons';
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
  ChatBubbleLeftRightIcon,
  PlayIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from './components/HeroIcons';
import XpWindow from './components/XpWindow';
import XpStartMenu from './components/XpStartMenu';
import FredBotWidget from './components/FredBotWidget';
import FredBotSvg from './components/FredBotSvg';
import PrintableCV from './components/PrintableCV';
import { getTotalExperienceYears, useLiveGitHubRepos } from './utils/liveResume';
import {
  PerfilContent,
  ProdutosContent,
  HoldingContent,
  ExperienciaContent,
  FormacaoContent,
  HabilidadesContent,
  ContatoContent,
  AssistenteContent,
} from './components/WindowContents';

const DOCK_APPS = [
  { id: 'perfil', label: 'Meu Perfil', icon: 'computer', bg: 'linear-gradient(180deg, #60c5ff 0%, #007aff 100%)' },
  { id: 'produtos', label: 'Projetos', icon: 'folder', bg: 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)' },
  { id: 'holding', label: 'FGA Holdings', icon: 'network', bg: 'linear-gradient(180deg, #14b8a6 0%, #0f766e 100%)' },
  { id: 'experiencia', label: 'Experiência', icon: 'briefcase', bg: 'linear-gradient(180deg, #fb923c 0%, #ea580c 100%)' },
  { id: 'formacao', label: 'Formação', icon: 'education', bg: 'linear-gradient(180deg, #818cf8 0%, #4f46e5 100%)' },
  { id: 'habilidades', label: 'Competências', icon: 'skills', bg: 'linear-gradient(180deg, #a78bfa 0%, #6d28d9 100%)' },
  { id: 'contato', label: 'Contato', icon: 'mail', bg: 'linear-gradient(180deg, #4ade80 0%, #16a34a 100%)' },
];

const COPY = {
  PT: {
    navHome: 'Início',
    navAbout: 'Sobre mim',
    navProjects: 'Projetos',
    navExperience: 'Experiência',
    navSkills: 'Competências',
    navContact: 'Contato',
    heroTitleBefore: 'Transformando ideias em soluções, ',
    heroTitleAccent1: 'tecnologia',
    heroTitleMid: ' e ',
    heroTitleAccent2: 'inovação.',
    heroSubLine1: 'Empreendedor | Desenvolvedor | Gestor de Projetos |',
    heroSubLine2: 'Tecnologia Educacional | Design e Identidade de Marca',
    ctaProjects: 'Conheça meus projetos',
    ctaContact: 'Entre em contato',
    statProjectsLabel: 'Projetos Públicos',
    statAreasLabel: 'Áreas de Atuação',
    statExpLabel: 'Anos de Experiência',
    statFocusLabel: 'Foco em Soluções Digitais',
    featuredTitle: 'Projetos e soluções em destaque',
    featuredSub: 'Meus principais projetos organizados por área de atuação.',
    gamesTitle: 'Games & Entretenimento',
    gamesSub: 'Projetos de jogos, cultura geek e experiências interativas.',
    watchIntro: 'Ver apresentação',
    tagline: 'FREDTECH SOLUTIONS · TECNOLOGIA · EDUCAÇÃO · INOVAÇÃO · FUTURO',
  },
  EN: {
    navHome: 'Home',
    navAbout: 'About me',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navSkills: 'Skills',
    navContact: 'Contact',
    heroTitleBefore: 'Turning ideas into solutions, ',
    heroTitleAccent1: 'technology',
    heroTitleMid: ' and ',
    heroTitleAccent2: 'innovation.',
    heroSubLine1: 'Entrepreneur | Developer | Project Manager |',
    heroSubLine2: 'Educational Technology | Brand Design & Identity',
    ctaProjects: 'Explore my projects',
    ctaContact: 'Get in touch',
    statProjectsLabel: 'Public Projects',
    statAreasLabel: 'Focus Areas',
    statExpLabel: 'Years of Experience',
    statFocusLabel: 'Digital Solutions Focus',
    featuredTitle: 'Featured projects & solutions',
    featuredSub: 'My main projects organized by area of expertise.',
    gamesTitle: 'Games & Entertainment',
    gamesSub: 'Game projects, geek culture, and interactive experiences.',
    watchIntro: 'Watch intro',
    tagline: 'FREDTECH SOLUTIONS · TECHNOLOGY · EDUCATION · INNOVATION · FUTURE',
  },
};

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

function createWindowState(id, zIndex) {
  const cfg = WINDOWS_CONFIG[id];
  return {
    ...cfg,
    pos: { ...cfg.defaultPos },
    size: { ...cfg.defaultSize },
    minimized: false,
    maximized: false,
    zIndex,
  };
}

export default function App() {
  const [windows, setWindows] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [topZ, setTopZ] = useState(20);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isLoggedOff, setIsLoggedOff] = useState(false);
  const [isFredBotOpen, setIsFredBotOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [lang, setLang] = useState('PT');
  const [showIntro, setShowIntro] = useState(true);
  const [isIntroFading, setIsIntroFading] = useState(false);
  const [isIntroMuted, setIsIntroMuted] = useState(true);
  const introVideoRef = useRef(null);

  const { repos } = useLiveGitHubRepos();
  const totalYears = Math.max(8, getTotalExperienceYears());
  const publicProjectCount = repos.length > 0 ? repos.length : 16;
  const t = COPY[lang];

  const finishIntro = useCallback(() => {
    setIsIntroFading((already) => {
      if (already) return already;
      setTimeout(() => {
        setShowIntro(false);
        setIsIntroFading(false);
      }, 650);
      return true;
    });
  }, []);

  const replayIntro = useCallback(() => {
    setIsIntroFading(false);
    setShowIntro(true);
  }, []);

  useEffect(() => {
    if (!showIntro) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIntro, finishIntro]);

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsStartOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setIsStartOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handlePrintCV = useCallback(() => {
    window.print();
  }, []);

  const openWindow = useCallback(
    (id) => {
      if (id === 'print-cv') {
        handlePrintCV();
        return;
      }
      if (id === 'assistente') {
        setIsStartOpen(false);
        setIsFredBotOpen(true);
        return;
      }
      setIsStartOpen(false);
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const exists = prev.find((w) => w.id === id);
          if (exists) {
            return prev.map((w) =>
              w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w
            );
          }
          return [...prev, createWindowState(id, nextZ)];
        });
        return nextZ;
      });
      setActiveId(id);
    },
    [handlePrintCV]
  );

  const focusWindow = useCallback((id) => {
    setIsStartOpen(false);
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w))
      );
      return nextZ;
    });
    setActiveId(id);
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows((prev) => {
      const remaining = prev.filter((w) => w.id !== id);
      if (remaining.length > 0) {
        const top = remaining.reduce((a, b) => (a.zIndex > b.zIndex ? a : b));
        setActiveId(top.minimized ? null : top.id);
      } else {
        setActiveId(null);
      }
      return remaining;
    });
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
    setActiveId((curr) => (curr === id ? null : curr));
  }, []);

  const maximizeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
  }, []);

  const moveWindow = useCallback((id, pos) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, pos } : w)));
  }, []);

  const resizeWindow = useCallback((id, size) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, size } : w)));
  }, []);

  const handleDockClick = useCallback(
    (id) => {
      const target = windows.find((w) => w.id === id);
      if (!target) {
        openWindow(id);
        return;
      }
      if (target.id === activeId && !target.minimized) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [windows, activeId, openWindow, minimizeWindow, focusWindow]
  );

  const renderWindowContent = (id) => {
    const props = { onOpenWindow: openWindow, onPrintCV: handlePrintCV };
    switch (id) {
      case 'perfil':
        return <PerfilContent {...props} />;
      case 'produtos':
        return <ProdutosContent {...props} />;
      case 'holding':
        return <HoldingContent {...props} />;
      case 'experiencia':
        return <ExperienciaContent {...props} />;
      case 'formacao':
        return <FormacaoContent {...props} />;
      case 'habilidades':
        return <HabilidadesContent {...props} />;
      case 'contato':
        return <ContatoContent {...props} />;
      case 'assistente':
        return <AssistenteContent {...props} />;
      default:
        return null;
    }
  };

  if (isLoggedOff) {
    const now = new Date();
    const lockDate = now.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    const lockTime = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <div className="xp-logon-screen">
        <div className="mac-lock-clock">
          <div className="mac-lock-date">{lockDate}</div>
          <div className="mac-lock-time">{lockTime}</div>
        </div>

        <div className="xp-logon-center">
          <button
            type="button"
            className="xp-logon-user"
            onClick={() => setIsLoggedOff(false)}
          >
            <div className="vista-logon-avatar-frame">
              <img src="/frederico-perfil.jpg" alt="Frederico Goulart Abreu" />
            </div>
            <strong>Frederico Goulart Abreu</strong>
            <span className="mac-lock-pill">Entrar no Portfólio</span>
          </button>
        </div>

        <div className="xp-logon-bottom">
          <div className="vista-logon-brand">
            <img
              src="/logo-fredtech-solutions.png"
              alt="FREDTECH Solutions"
              className="ft-lock-logo"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`xp-desktop ft-portfolio-root ${lightMode ? 'is-bright-mode' : ''}`}
        onClick={() => setIsStartOpen(false)}
      >
        {/* Fundo tech com brilhos sutis em azul e ciano */}
        <div className="ft-ambient-bg" aria-hidden="true">
          <div className="ft-glow-orb ft-glow-1" />
          <div className="ft-glow-orb ft-glow-2" />
          <div className="ft-glow-orb ft-glow-3" />
          <div className="ft-grid-pattern" />
        </div>

        {/* Container principal rolável */}
        <div className="ft-shell">
          {/* 1. Barra Superior de Navegação */}
          <header className="ft-navbar" role="navigation" aria-label="Navegação principal">
            <button
              type="button"
              className="ft-brand-logo-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsStartOpen((v) => !v);
              }}
              title="Menu FREDTECH Solutions (Ctrl+K)"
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
                className={`ft-nav-item ${!activeId ? 'is-active' : ''}`}
                onClick={() => {
                  setWindows([]);
                  setActiveId(null);
                }}
              >
                <HomeIcon size={16} />
                <span>{t.navHome}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeId === 'perfil' ? 'is-active' : ''}`}
                onClick={() => openWindow('perfil')}
              >
                <UserIcon size={16} />
                <span>{t.navAbout}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeId === 'produtos' ? 'is-active' : ''}`}
                onClick={() => openWindow('produtos')}
              >
                <LayersIcon size={16} />
                <span>{t.navProjects}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeId === 'experiencia' ? 'is-active' : ''}`}
                onClick={() => openWindow('experiencia')}
              >
                <BriefcaseIcon size={16} />
                <span>{t.navExperience}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeId === 'habilidades' ? 'is-active' : ''}`}
                onClick={() => openWindow('habilidades')}
              >
                <CodeBracketIcon size={16} />
                <span>{t.navSkills}</span>
              </button>
              <button
                type="button"
                className={`ft-nav-item ${activeId === 'contato' ? 'is-active' : ''}`}
                onClick={() => openWindow('contato')}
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
                aria-label="Alternar tema de iluminação"
                title={lightMode ? 'Modo Escuro Profundo' : 'Modo Azul Luminoso'}
              >
                {lightMode ? <SunIcon size={16} /> : <MoonIcon size={16} />}
              </button>

              <button
                type="button"
                className="ft-lang-btn"
                onClick={() => setLang((prev) => (prev === 'PT' ? 'EN' : 'PT'))}
                aria-label="Alternar idioma"
                title="Alternar idioma (PT / EN)"
              >
                <span>{lang}</span>
                <ChevronDownIcon size={13} />
              </button>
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
                  onClick={() => openWindow('produtos')}
                >
                  <RocketLaunchIcon size={17} />
                  <span>{t.ctaProjects}</span>
                </button>
                <button
                  type="button"
                  className="ft-btn-outline"
                  onClick={() => openWindow('contato')}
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
                onClick={() => openWindow('perfil')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openWindow('perfil');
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
                onClick={() => openWindow('produtos')}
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
                onClick={() => openWindow('holding')}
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
                onClick={() => openWindow('experiencia')}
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
                onClick={() => openWindow('perfil')}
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
                    <h3>{lang === 'PT' ? category.titlePt : category.titleEn}</h3>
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

        {/* 5. Rodapé com Redes Sociais, Dock Interativo e Assinatura FREDTECH Solutions */}
        <footer className="fga-bottom-bar ft-footer-bar" role="navigation" aria-label="Dock e links rápidos">
          <div className="fga-tagline-strip">{t.tagline}</div>

          <div className="fga-bottom-row">
            <div className="fga-social-row">
              <a
                href="https://www.linkedin.com/in/fredericogoulartabreupcd/"
                target="_blank"
                rel="noopener noreferrer"
                className="fga-social-btn"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="https://github.com/FREDTECHSYSTEMS?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="fga-social-btn"
                title="GitHub"
                aria-label="GitHub"
              >
                GH
              </a>
              <a
                href="https://wa.me/5531997661377"
                target="_blank"
                rel="noopener noreferrer"
                className="fga-social-btn"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <ChatBubbleLeftRightIcon size={17} />
              </a>
              <a
                href="mailto:fgoulartabreu@outlook.com"
                className="fga-social-btn"
                title="Enviar E-mail"
                aria-label="Enviar E-mail"
              >
                <EnvelopeIcon size={17} />
              </a>
              <button
                type="button"
                className="fga-social-btn"
                onClick={replayIntro}
                title={t.watchIntro}
                aria-label={t.watchIntro}
              >
                <PlayIcon size={15} />
              </button>
            </div>

            <div className="mac-dock fga-inline-dock" onClick={(e) => e.stopPropagation()}>
              {DOCK_APPS.map((app) => {
                const win = windows.find((w) => w.id === app.id);
                const isOpen = !!win;
                return (
                  <button
                    key={app.id}
                    type="button"
                    className="mac-dock-item"
                    onClick={() => handleDockClick(app.id)}
                    aria-label={app.label}
                  >
                    <span className="mac-dock-tooltip">{app.label}</span>
                    <span className="mac-dock-icon mac-dock-squircle" style={{ background: app.bg }}>
                      <XpIcon type={app.icon} size={22} />
                    </span>
                    {isOpen && <span className="mac-dock-dot" />}
                  </button>
                );
              })}

              <div className="mac-dock-sep" aria-hidden="true" />

              <button
                type="button"
                className="mac-dock-item"
                onClick={() => setIsFredBotOpen((v) => !v)}
                aria-label="FRED-BOT IA"
              >
                <span className="mac-dock-tooltip">FRED-BOT IA</span>
                <span className="mac-dock-icon mac-dock-bot">
                  <FredBotSvg head state="idle" />
                </span>
              </button>

              <button
                type="button"
                className="mac-dock-item"
                onClick={handlePrintCV}
                aria-label="Currículo PDF"
              >
                <span className="mac-dock-tooltip">Currículo.pdf</span>
                <span
                  className="mac-dock-icon mac-dock-squircle"
                  style={{ background: 'linear-gradient(180deg, #ef4444 0%, #b91c1c 100%)', color: '#ffffff' }}
                >
                  <XpIcon type="pdf" size={21} />
                </span>
              </button>
            </div>

            <button
              type="button"
              className="ft-footer-logo-btn"
              onClick={() => setIsFredBotOpen((v) => !v)}
              title="Abrir FRED-BOT IA"
            >
              <img
                src="/logo-fredtech-solutions.png"
                alt="FREDTECH Solutions"
                className="ft-footer-logo-img"
              />
            </button>
          </div>
        </footer>

        {/* Janelas Interativas abertas sobre o Dashboard */}
        {windows.map((win) => (
          <XpWindow
            key={win.id}
            win={win}
            isActive={win.id === activeId}
            onFocus={focusWindow}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onMaximize={maximizeWindow}
            onMove={moveWindow}
            onResize={resizeWindow}
            onOpenWindow={openWindow}
            onPrintCV={handlePrintCV}
          >
            {renderWindowContent(win.id)}
          </XpWindow>
        ))}

        {/* Menu Spotlight FGA OS */}
        <XpStartMenu
          isOpen={isStartOpen}
          onOpenWindow={openWindow}
          onPrintCV={handlePrintCV}
          onLogoff={() => setIsLoggedOff(true)}
          onClose={() => setIsStartOpen(false)}
        />

        {/* Assistente FRED-BOT IA */}
        {!showIntro && (
          <FredBotWidget
            isOpen={isFredBotOpen}
            onToggle={setIsFredBotOpen}
            onOpenWindow={openWindow}
            onPrintCV={handlePrintCV}
          />
        )}
      </div>

      {/* Vídeo de Abertura em tela cheia (opcional sob demanda) */}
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
                  <SpeakerXMarkIcon size={15} /> Ativar som
                </>
              ) : (
                <>
                  <SpeakerWaveIcon size={15} /> Som ativo
                </>
              )}
            </button>
            <button
              type="button"
              className="vista-intro-btn vista-intro-skip"
              onClick={finishIntro}
            >
              Pular abertura →
            </button>
          </div>
        </div>
      )}

      <PrintableCV />
    </>
  );
}
