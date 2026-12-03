import React, { useState, useCallback, useEffect, useRef } from 'react';
import { WINDOWS_CONFIG } from './data/portfolioData';
import { XpIcon, XpWindowsFlag } from './components/XpIcons';
import XpWindow from './components/XpWindow';
import XpTaskbar from './components/XpTaskbar';
import XpStartMenu from './components/XpStartMenu';
import VistaSidebar from './components/VistaSidebar';
import FredBotWidget from './components/FredBotWidget';
import PrintableCV from './components/PrintableCV';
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

const DESKTOP_ICONS = [
  { id: 'produtos', label: 'Projetos', icon: 'folder', bg: 'linear-gradient(180deg, #5cc4ff 0%, #1c88e8 100%)' },
  { id: 'experiencia', label: 'Experiência', icon: 'briefcase', bg: 'linear-gradient(180deg, #ff9f40 0%, #f05a00 100%)' },
  { id: 'perfil', label: 'Meu Perfil', icon: 'computer', bg: 'linear-gradient(180deg, #2b3a55 0%, #111827 100%)' },
  { id: 'holding', label: 'FGA Holdings', icon: 'network', bg: 'linear-gradient(180deg, #00b8ae 0%, #0a4f7a 100%)' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', bg: 'linear-gradient(180deg, #0a66c2 0%, #004182 100%)', href: 'https://www.linkedin.com/in/fredericogoulartabreupcd/' },
  { id: 'github', label: 'GitHub', icon: 'github', bg: 'linear-gradient(180deg, #24292f 0%, #0d1117 100%)', href: 'https://github.com/FREDTECHSYSTEMS?tab=repositories' },
  { id: 'contato', label: 'Vamos Conversar', icon: 'mail', bg: 'linear-gradient(180deg, #4cd964 0%, #24b040 100%)' },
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
  const [topZ, setTopZ] = useState(11);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [showBalloon, setShowBalloon] = useState(true);
  const [isLoggedOff, setIsLoggedOff] = useState(false);
  const [isFredBotOpen, setIsFredBotOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [isIntroFading, setIsIntroFading] = useState(false);
  const [isIntroMuted, setIsIntroMuted] = useState(true);
  const introVideoRef = useRef(null);

  const finishIntro = useCallback(() => {
    setIsIntroFading((already) => {
      if (already) return already;
      setTimeout(() => setShowIntro(false), 650);
      return true;
    });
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
    if (showIntro) return undefined;
    const timer = setTimeout(() => setShowBalloon(false), 12000);
    return () => clearTimeout(timer);
  }, [showIntro]);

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
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, pos } : w))
    );
  }, []);

  const resizeWindow = useCallback((id, size) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, size } : w))
    );
  }, []);

  // Atalhos de teclado do FGA OS (Ctrl/Cmd+K para Spotlight, Esc para fechar menus)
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

  const handleTaskClick = useCallback(
    (id) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;
      if (target.id === activeId && !target.minimized) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [windows, activeId, minimizeWindow, focusWindow]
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
        className="xp-desktop"
        onClick={() => {
          setSelectedIcon(null);
          setIsStartOpen(false);
        }}
      >
        {/* Papel de parede exclusivo FREDTECH com vinheta atmosférica */}
        <div className="xp-wallpaper" aria-hidden="true">
          <img
            src="/wallpaper-fredtech.jpg"
            alt=""
            className="xp-wallpaper-img"
          />
          <div className="fga-wallpaper-scrim" />
        </div>

        {/* Hero Tipográfico Minimalista no centro da mesa (estilo referência macOS) */}
        <main className="fga-desktop-hero" aria-label="Apresentação de Frederico Goulart Abreu">
          <p className="fga-hero-kicker">
            Focado em Desenvolvimento de Sistemas, Gestão e Inovação
          </p>
          <h1 className="fga-hero-title">
            Construindo soluções digitais que unem clareza, usabilidade e propósito.
          </h1>
          <p className="fga-hero-sub">
            Transformo processos e ideias complexas em sistemas web intuitivos, modernos e
            prontos para gerar impacto desde a primeira interação.
          </p>
        </main>

        {/* Widgets flutuantes na mesa */}
        <VistaSidebar
          onOpenWindow={openWindow}
          onPrintCV={handlePrintCV}
          isFredBotOpen={isFredBotOpen}
          onToggleFredBot={setIsFredBotOpen}
        />

        {/* Ícones da Área de Trabalho em coluna minimalista à esquerda */}
        <div className="xp-desktop-icons" role="list" aria-label="Ícones da área de trabalho">
          {DESKTOP_ICONS.map((item) => {
            const trigger = () => {
              if (item.href) {
                window.open(item.href, '_blank', 'noopener,noreferrer');
              } else {
                openWindow(item.id);
              }
            };
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`xp-desktop-icon ${selectedIcon === item.id ? 'is-selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIcon(item.id);
                  setIsStartOpen(false);
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  trigger();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') trigger();
                }}
                title={`Clique duas vezes para abrir ${item.label}`}
              >
                <span className="fga-squircle-icon" style={{ background: item.bg }}>
                  {item.icon === 'linkedin' ? (
                    <strong className="fga-icon-glyph">in</strong>
                  ) : item.icon === 'github' ? (
                    <strong className="fga-icon-glyph">GH</strong>
                  ) : (
                    <XpIcon type={item.icon} size={26} />
                  )}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Janelas abertas */}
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

        {/* Menu Iniciar */}
        <XpStartMenu
          isOpen={isStartOpen}
          onOpenWindow={openWindow}
          onPrintCV={handlePrintCV}
          onLogoff={() => setIsLoggedOff(true)}
          onClose={() => setIsStartOpen(false)}
        />

        {/* Assistente flutuante FRED-BOT (igual ao site FREDTECH) */}
        {!showIntro && (
          <FredBotWidget
            isOpen={isFredBotOpen}
            onToggle={setIsFredBotOpen}
            onOpenWindow={openWindow}
            onPrintCV={handlePrintCV}
          />
        )}

        {/* Barra de Tarefas */}
        <XpTaskbar
          openWindows={windows}
          activeWindowId={activeId}
          isStartOpen={isStartOpen}
          onToggleStart={() => setIsStartOpen((v) => !v)}
          onTaskClick={handleTaskClick}
          onOpenWindow={openWindow}
          onPrintCV={handlePrintCV}
          showBalloon={showBalloon && !showIntro}
          onDismissBalloon={() => setShowBalloon(false)}
        />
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
              {isIntroMuted ? '🔇 Ativar som' : '🔊 Silenciar'}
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
