import React, { useState, useCallback, useEffect, useRef } from 'react';
import { WINDOWS_CONFIG } from './data/portfolioData';
import { XpIcon } from './components/XpIcons';
import {
  HomeIcon,
  Squares2X2Icon,
  UserIcon,
  CpuChipIcon,
  EnvelopeIcon,
  SunIcon,
  RocketLaunchIcon,
  PlayIcon,
  AcademicCapIcon,
  ChevronRightIcon,
  ArrowTopRightOnSquareIcon,
  ChatBubbleLeftRightIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from './components/HeroIcons';
import XpWindow from './components/XpWindow';
import XpStartMenu from './components/XpStartMenu';
import FredBotWidget from './components/FredBotWidget';
import FredBotSvg from './components/FredBotSvg';
import PrintableCV from './components/PrintableCV';
import { getTotalExperienceYears } from './utils/liveResume';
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

const ECOSYSTEM_ITEMS = [
  {
    id: 'nexus',
    letter: 'N',
    title: 'Nexus 2',
    sub: 'Plataforma Web',
    badgeBg: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    cardBg: 'linear-gradient(160deg, rgba(37,99,235,0.58), rgba(15,42,102,0.72))',
    url: 'https://nexus-2-two.vercel.app',
  },
  {
    id: 'scholarium',
    letter: 'S',
    title: 'Scholarium',
    sub: 'Gestão Escolar',
    badgeBg: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
    cardBg: 'linear-gradient(160deg, rgba(109,40,217,0.58), rgba(46,16,101,0.72))',
    url: 'https://fredtechscholarium.vercel.app/',
  },
  {
    id: 'oraculum',
    letter: 'O',
    title: 'Oraculum®',
    sub: 'Inteligência Artificial',
    badgeBg: 'linear-gradient(135deg, #f97316, #c2410c)',
    cardBg: 'linear-gradient(160deg, rgba(18,32,62,0.82), rgba(10,18,38,0.88))',
    url: 'https://ia-chi-ten.vercel.app/',
  },
  {
    id: 'conversio',
    letter: 'C',
    title: 'Conversio®',
    sub: 'PDF & Documentos',
    badgeBg: 'linear-gradient(135deg, #06b6d4, #0e7490)',
    cardBg: 'linear-gradient(160deg, rgba(8,145,178,0.6), rgba(12,74,110,0.76))',
    url: 'https://pdflexfredtech.vercel.app/',
  },
  {
    id: 'hubtrack',
    letter: 'H',
    title: 'HubTrack®',
    sub: 'CRM & Clientes',
    badgeBg: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    cardBg: 'linear-gradient(160deg, rgba(91,33,182,0.58), rgba(30,27,75,0.78))',
    url: 'https://hubtrack-indol.vercel.app',
  },
  {
    id: 'github',
    letter: 'G',
    title: 'GitHub®',
    sub: 'Todos os Projetos',
    badgeBg: 'linear-gradient(135deg, #16a34a, #15803d)',
    cardBg: 'linear-gradient(160deg, rgba(21,128,61,0.58), rgba(6,78,59,0.78))',
    url: 'https://github.com/FREDTECHSYSTEMS?tab=repositories',
  },
];

const DOCK_APPS = [
  { id: 'perfil', label: 'Meu Perfil', icon: 'computer', bg: 'linear-gradient(180deg, #60c5ff 0%, #007aff 100%)' },
  { id: 'produtos', label: 'Projetos', icon: 'folder', bg: 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)' },
  { id: 'holding', label: 'FGA Holdings', icon: 'network', bg: 'linear-gradient(180deg, #14b8a6 0%, #0f766e 100%)' },
  { id: 'experiencia', label: 'Experiência', icon: 'briefcase', bg: 'linear-gradient(180deg, #fb923c 0%, #ea580c 100%)' },
  { id: 'formacao', label: 'Formação', icon: 'education', bg: 'linear-gradient(180deg, #818cf8 0%, #4f46e5 100%)' },
  { id: 'habilidades', label: 'Tecnologias', icon: 'skills', bg: 'linear-gradient(180deg, #a78bfa 0%, #6d28d9 100%)' },
  { id: 'contato', label: 'Contato', icon: 'mail', bg: 'linear-gradient(180deg, #4ade80 0%, #16a34a 100%)' },
];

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
  const [darkMood, setDarkMood] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [isIntroFading, setIsIntroFading] = useState(false);
  const [isIntroMuted, setIsIntroMuted] = useState(true);
  const introVideoRef = useRef(null);

  const totalYears = getTotalExperienceYears();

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
            <span className="mac-lock-pill">Entrar no FGA OS</span>
          </button>
        </div>

        <div className="xp-logon-bottom">
          <div className="vista-logon-brand">
            <img src="/icone-fga.png" alt="FGA OS" className="mac-lock-logo" />
            <div className="xp-logon-xp">
              FGA <span>OS</span>
            </div>
            <span className="vista-logon-edition">Portfólio Interativo</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`xp-desktop fga-glass-desktop ${darkMood ? 'is-deep-dark' : ''}`}
        onClick={() => setIsStartOpen(false)}
      >
        {/* Fundo luminoso azul aurora FREDTECH */}
        <div className="xp-wallpaper" aria-hidden="true">
          <img src="/wallpaper-fredtech.jpg" alt="" className="xp-wallpaper-img" />
          <div className="fga-aurora-overlay" />
        </div>

        {/* Shell Principal do Layout FREDTECH / FGA OS */}
        <div className="fga-shell">
          {/* 1. Barra Superior em Vidro Flutuante */}
          <header className="fga-top-pill" role="navigation" aria-label="Navegação principal do FGA OS">
            <button
              type="button"
              className="fga-brand-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsStartOpen((v) => !v);
              }}
              title="Menu FGA OS (Ctrl+K)"
            >
              <img src="/icone-fga.png" alt="FREDTECH" className="fga-brand-icon" />
              <span className="fga-brand-word">
                FRED<span>TECH</span>
              </span>
            </button>

            <nav className="fga-pill-nav" aria-label="Seções do portfólio">
              <button
                type="button"
                className={`fga-nav-btn ${!activeId ? 'is-active' : ''}`}
                onClick={() => {
                  setWindows([]);
                  setActiveId(null);
                }}
              >
                <HomeIcon size={16} /> Início
              </button>
              <button
                type="button"
                className={`fga-nav-btn ${activeId === 'produtos' ? 'is-active' : ''}`}
                onClick={() => openWindow('produtos')}
              >
                <Squares2X2Icon size={16} /> Projetos
              </button>
              <button
                type="button"
                className={`fga-nav-btn ${activeId === 'perfil' ? 'is-active' : ''}`}
                onClick={() => openWindow('perfil')}
              >
                <UserIcon size={16} /> Sobre
              </button>
              <button
                type="button"
                className={`fga-nav-btn ${activeId === 'habilidades' ? 'is-active' : ''}`}
                onClick={() => openWindow('habilidades')}
              >
                <CpuChipIcon size={16} /> Tecnologias
              </button>
              <button
                type="button"
                className={`fga-nav-btn ${activeId === 'contato' ? 'is-active' : ''}`}
                onClick={() => openWindow('contato')}
              >
                <EnvelopeIcon size={16} /> Contato
              </button>
            </nav>

            <div className="fga-top-right">
              <button
                type="button"
                className={`fga-theme-switch ${darkMood ? 'is-on' : ''}`}
                onClick={() => setDarkMood((v) => !v)}
                aria-label="Alternar contraste do fundo"
                title="Alternar intensidade de luz do fundo"
              >
                <SunIcon size={16} className="fga-theme-sun" />
                <span className="fga-theme-track">
                  <span className="fga-theme-knob" />
                </span>
              </button>

              <a
                href="https://site-fredtechsystems.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="fga-portal-pill"
              >
                <span>FREDTECH</span>
                <ArrowTopRightOnSquareIcon size={13} />
              </a>
            </div>
          </header>

          {/* 2. Hero em 3 Colunas (Texto + Foto Central + Card Meu Ecossistema) */}
          <main className="fga-hero-grid">
            {/* Esquerda: Apresentação */}
            <div className="fga-hero-left">
              <div className="fga-online-chip">
                <span className="fga-online-dot" />
                <span>Online · Sempre em evolução</span>
              </div>

              <h1 className="fga-main-name">
                <span className="fga-name-white">Frederico</span>
                <span className="fga-name-cyan">Goulart Abreu</span>
              </h1>

              <p className="fga-role-line">
                Desenvolvedor · Arquiteto de Soluções · Inovador
              </p>

              <p className="fga-hero-desc">
                Transformando ideias em soluções digitais, conectando pessoas, tecnologia e
                oportunidades.
              </p>

              <div className="fga-hero-ctas">
                <button
                  type="button"
                  className="fga-cta-primary"
                  onClick={() => openWindow('produtos')}
                >
                  <RocketLaunchIcon size={18} />
                  <span>Conheça meu ecossistema</span>
                  <ChevronRightIcon size={15} />
                </button>
                <button
                  type="button"
                  className="fga-cta-glass"
                  onClick={replayIntro}
                >
                  <PlayIcon size={15} />
                  <span>Ver apresentação</span>
                </button>
              </div>
            </div>

            {/* Centro: Foto de Perfil em destaque */}
            <div className="fga-hero-center">
              <div
                className="fga-portrait-wrap"
                onClick={() => openWindow('perfil')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openWindow('perfil');
                }}
                title="Clique para abrir Meu Perfil"
              >
                <img
                  src="/frederico-perfil.jpg"
                  alt="Frederico Goulart Abreu"
                  className="fga-portrait-img"
                  decoding="async"
                />
                <div className="fga-portrait-badge">
                  <img src="/icone-fga.png" alt="" />
                  <span>FREDTECH · FGA OS</span>
                </div>
              </div>
            </div>

            {/* Direita: Card Glass Meu Ecossistema */}
            <aside className="fga-eco-card" aria-label="Meu Ecossistema">
              <div className="fga-card-head">
                <Squares2X2Icon size={17} className="fga-grid-ico" />
                <h2>Meu Ecossistema</h2>
              </div>

              <div className="fga-eco-list">
                {ECOSYSTEM_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fga-eco-row"
                  >
                    <span className="fga-letter-sq" style={{ background: item.badgeBg }}>
                      {item.letter}
                    </span>
                    <span className="fga-eco-name">{item.title}</span>
                    <ChevronRightIcon size={15} className="fga-eco-arrow" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                className="fga-eco-more"
                onClick={() => openWindow('produtos')}
              >
                <span>e muito mais...</span>
                <ChevronRightIcon size={13} />
              </button>
            </aside>
          </main>

          {/* 3. Faixa Inferior: Meus Projetos + Cards de Experiência & Inovação */}
          <section className="fga-lower-grid" aria-label="Meus Projetos e Destaques">
            <div className="fga-projects-panel">
              <div className="fga-projects-head">
                <div className="fga-card-head">
                  <Squares2X2Icon size={17} className="fga-grid-ico" />
                  <h2>Meus Projetos</h2>
                </div>
                <button
                  type="button"
                  className="fga-see-all"
                  onClick={() => openWindow('produtos')}
                >
                  <span>Ver todos</span>
                  <ChevronRightIcon size={14} />
                </button>
              </div>

              <div className="fga-projects-row">
                {ECOSYSTEM_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fga-proj-tile"
                    style={{ background: item.cardBg }}
                  >
                    <span className="fga-tile-badge" style={{ background: item.badgeBg }}>
                      {item.letter}
                    </span>
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="fga-stats-col">
              <button
                type="button"
                className="fga-stat-pill"
                onClick={() => openWindow('experiencia')}
              >
                <span className="fga-stat-ico">
                  <AcademicCapIcon size={28} />
                </span>
                <div>
                  <strong>{totalYears} anos</strong>
                  <span>de experiência profissional</span>
                </div>
              </button>

              <button
                type="button"
                className="fga-stat-pill"
                onClick={() => openWindow('holding')}
              >
                <span className="fga-stat-ico">
                  <RocketLaunchIcon size={26} />
                </span>
                <div>
                  <strong>Inovação</strong>
                  <span>como propósito</span>
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* 4. Rodapé Escuro com Tagline, Redes Sociais, Dock macOS e Marca FREDTECH */}
        <footer className="fga-bottom-bar" role="navigation" aria-label="Dock e links rápidos">
          <div className="fga-tagline-strip">
            FREDTECH · TECNOLOGIA · EDUCAÇÃO · INOVAÇÃO · FUTURO
          </div>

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
              className="fga-footer-signature"
              onClick={() => setIsFredBotOpen((v) => !v)}
              title="Abrir FRED-BOT IA"
            >
              <img src="/icone-fga.png" alt="FREDTECH" />
              <div>
                <strong>
                  FRED<span>TECH</span>
                </strong>
                <span>by Frederico Goulart Abreu</span>
              </div>
            </button>
          </div>
        </footer>

        {/* Janelas Interativas macOS abertas sobre o Dashboard */}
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

      {/* Vídeo de Abertura em tela cheia */}
      {showIntro && (
        <div
          className={`vista-intro-overlay ${isIntroFading ? 'is-fading' : ''}`}
          role="dialog"
          aria-label="Abertura do FGA OS"
        >
          <video
            ref={introVideoRef}
            className="vista-intro-video"
            src="/abertura-vista.mp4?v=2"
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
                  <SpeakerWaveIcon size={15} /> Silenciar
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

      {/* Currículo limpo apenas para impressão / PDF */}
      <PrintableCV />
    </>
  );
}
