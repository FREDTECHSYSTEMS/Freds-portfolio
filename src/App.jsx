import React, { useState, useCallback, useEffect } from 'react';
import { WINDOWS_CONFIG } from './data/portfolioData';
import { XpIcon, XpWindowsFlag } from './components/XpIcons';
import XpWindow from './components/XpWindow';
import XpTaskbar from './components/XpTaskbar';
import XpStartMenu from './components/XpStartMenu';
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
  { id: 'perfil', label: 'Meu Perfil', icon: 'computer' },
  { id: 'produtos', label: 'FGA Produtos', icon: 'folder' },
  { id: 'holding', label: 'FGA Holdings', icon: 'network' },
  { id: 'experiencia', label: 'Experiência', icon: 'briefcase' },
  { id: 'formacao', label: 'Formação', icon: 'education' },
  { id: 'habilidades', label: 'Habilidades', icon: 'skills' },
  { id: 'contato', label: 'Contato', icon: 'mail' },
  { id: 'assistente', label: 'Assistente FGA', icon: 'assistant' },
  { id: 'print-cv', label: 'Currículo.pdf', icon: 'pdf' },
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
  const [windows, setWindows] = useState(() => [createWindowState('perfil', 10)]);
  const [activeId, setActiveId] = useState('perfil');
  const [topZ, setTopZ] = useState(11);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [showBalloon, setShowBalloon] = useState(true);
  const [isLoggedOff, setIsLoggedOff] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowBalloon(false), 12000);
    return () => clearTimeout(timer);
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
    return (
      <div className="xp-logon-screen">
        <div className="xp-logon-top" />
        <div className="xp-logon-center">
          <div className="xp-logon-left">
            <div className="xp-logon-logo">
              <XpWindowsFlag size={52} />
              <div>
                <div className="xp-logon-ms">Frederico</div>
                <div className="xp-logon-xp">
                  Portfólio <span>XP</span>
                </div>
              </div>
            </div>
            <p className="xp-logon-hint">Para começar, clique no seu nome de usuário</p>
          </div>
          <div className="xp-logon-divider" />
          <div className="xp-logon-right">
            <button
              type="button"
              className="xp-logon-user"
              onClick={() => setIsLoggedOff(false)}
            >
              <img src="/frederico-perfil.jpg" alt="Frederico Goulart Abreu" />
              <div>
                <strong>Frederico Goulart Abreu</strong>
                <span>FGA Holding · Entrar na área de trabalho</span>
              </div>
            </button>
          </div>
        </div>
        <div className="xp-logon-bottom">
          <span>Windows XP · Portfólio Interativo</span>
          <span>Clique no usuário para voltar</span>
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
        {/* Papel de parede exclusivo FREDTECH (Windows XP / Frutiger Aero) */}
        <div className="xp-wallpaper" aria-hidden="true">
          <img
            src="/wallpaper-fredtech.jpg"
            alt=""
            className="xp-wallpaper-img"
          />
        </div>

        {/* Ícones da Área de Trabalho */}
        <div className="xp-desktop-icons" role="list" aria-label="Ícones da área de trabalho">
          {DESKTOP_ICONS.map((item) => (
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
                openWindow(item.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') openWindow(item.id);
              }}
              title={`Clique duas vezes para abrir ${item.label}`}
            >
              <XpIcon type={item.icon} size={36} />
              <span>{item.label}</span>
            </button>
          ))}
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

        {/* Barra de Tarefas */}
        <XpTaskbar
          openWindows={windows}
          activeWindowId={activeId}
          isStartOpen={isStartOpen}
          onToggleStart={() => setIsStartOpen((v) => !v)}
          onTaskClick={handleTaskClick}
          onOpenWindow={openWindow}
          onPrintCV={handlePrintCV}
          showBalloon={showBalloon}
          onDismissBalloon={() => setShowBalloon(false)}
        />
      </div>

      {/* Currículo limpo apenas para impressão / PDF */}
      <PrintableCV />
    </>
  );
}
