import React, { useState, useEffect } from 'react';
import { XpIcon } from './XpIcons';
import FredBotSvg from './FredBotSvg';

const DOCK_APPS = [
  { id: 'perfil', label: 'Meu Perfil', icon: 'computer', bg: 'linear-gradient(180deg, #5cc4ff 0%, #007aff 100%)' },
  { id: 'experiencia', label: 'Experiência', icon: 'briefcase', bg: 'linear-gradient(180deg, #ff9f40 0%, #f05a00 100%)' },
  { id: 'contato', label: 'Vamos Conversar', icon: 'mail', bg: 'linear-gradient(180deg, #4cd964 0%, #24b040 100%)' },
  { id: 'formacao', label: 'Formação', icon: 'education', bg: 'linear-gradient(180deg, #6366f1 0%, #3730a3 100%)' },
  { id: 'habilidades', label: 'Habilidades', icon: 'skills', bg: 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)' },
];

export default function XpTaskbar({
  openWindows,
  activeWindowId,
  isStartOpen,
  onToggleStart,
  onTaskClick,
  onOpenWindow,
  onPrintCV,
  showBalloon,
  onDismissBalloon,
}) {
  const [clockLabel, setClockLabel] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const weekday = now
        .toLocaleDateString('pt-BR', { weekday: 'short' })
        .replace('.', '');
      const day = now.getDate();
      const month = now
        .toLocaleDateString('pt-BR', { month: 'short' })
        .replace('.', '');
      const time = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setClockLabel(`${weekday}. ${day} de ${month}.  ${time}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const activeWin = openWindows.find((w) => w.id === activeWindowId && !w.minimized);
  const activeAppName = activeWin ? activeWin.shortTitle : 'FGA OS · Portfólio';

  const handleDockAppClick = (id) => {
    const isOpen = openWindows.some((w) => w.id === id);
    if (isOpen) {
      onTaskClick(id);
    } else {
      onOpenWindow(id);
    }
  };

  return (
    <>
      {/* Barra de Menus Superior do FGA OS */}
      <header className="mac-menubar" role="navigation" aria-label="Barra de menus do FGA OS">
        <div className="mac-menubar-left">
          <button
            type="button"
            className={`mac-apple-btn ${isStartOpen ? 'is-open' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleStart();
            }}
            aria-expanded={isStartOpen}
            aria-label="Menu FGA OS (Ctrl+K)"
            title="Menu FGA OS (Ctrl+K)"
          >
            <img src="/icone-fga.png" alt="FGA OS" className="mac-apple-logo" />
          </button>

          <span className="mac-app-name">{activeAppName}</span>

          <button type="button" className="mac-top-item" onClick={onPrintCV}>
            Arquivo
          </button>
          <button type="button" className="mac-top-item" onClick={() => onOpenWindow('perfil')}>
            Visualizar
          </button>
          <button type="button" className="mac-top-item" onClick={() => onOpenWindow('produtos')}>
            Projetos
          </button>
          <button type="button" className="mac-top-item" onClick={() => onOpenWindow('contato')}>
            Contato
          </button>
          <button type="button" className="mac-top-item" onClick={() => onOpenWindow('assistente')}>
            Ajuda
          </button>
        </div>

        <div className="mac-menubar-right">
          <button
            type="button"
            className="mac-available-pill"
            title="Disponível para oportunidades — Clique para entrar em contato"
            onClick={() => onOpenWindow('contato')}
          >
            <span className="mac-available-dot" />
            <span>Disponível agora</span>
          </button>
          <button
            type="button"
            className="mac-status-btn"
            title="Abrir FRED-BOT IA"
            onClick={() => onOpenWindow('assistente')}
          >
            🤖
          </button>
          <button
            type="button"
            className="mac-status-btn"
            title="Imprimir / Baixar Currículo (PDF)"
            onClick={onPrintCV}
          >
            📄
          </button>
          <span className="mac-clock" title="Data e hora do sistema">
            {clockLabel}
          </span>
        </div>
      </header>

      {/* Notificação flutuante estilo macOS no canto superior direito */}
      {showBalloon && (
        <div className="mac-notification" role="status" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="mac-notif-close"
            aria-label="Fechar aviso"
            onClick={onDismissBalloon}
          >
            ×
          </button>
          <div className="mac-notif-icon">
            <img src="/icone-fga.png" alt="FGA OS" />
          </div>
          <div className="mac-notif-body">
            <strong>Bem-vindo ao FGA OS!</strong>
            <p>
              Use o <strong>Dock</strong> abaixo, pressione <strong>Ctrl+K</strong> ou clique nos ícones
              para explorar o portfólio de Frederico Goulart Abreu.
            </p>
          </div>
        </div>
      )}

      {/* Dock flutuante inferior do FGA OS */}
      <footer className="mac-dock-wrap" role="navigation" aria-label="Dock do FGA OS">
        <div className="mac-dock" onClick={(e) => e.stopPropagation()}>
          {DOCK_APPS.map((app) => {
            const win = openWindows.find((w) => w.id === app.id);
            const isOpen = !!win;
            const isActive = win && win.id === activeWindowId && !win.minimized;
            return (
              <button
                key={app.id}
                type="button"
                className={`mac-dock-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleDockAppClick(app.id)}
                aria-label={app.label}
              >
                <span className="mac-dock-tooltip">{app.label}</span>
                <span className="mac-dock-icon mac-dock-squircle" style={{ background: app.bg }}>
                  <XpIcon type={app.icon} size={24} />
                </span>
                {isOpen && <span className="mac-dock-dot" />}
              </button>
            );
          })}

          <div className="mac-dock-sep" aria-hidden="true" />

          <button
            type="button"
            className="mac-dock-item"
            onClick={() => handleDockAppClick('produtos')}
            aria-label="Projetos"
          >
            <span className="mac-dock-tooltip">Projetos</span>
            <span
              className="mac-dock-icon mac-dock-squircle"
              style={{ background: 'linear-gradient(180deg, #6ad0ff 0%, #1c88e8 100%)' }}
            >
              <XpIcon type="folder" size={24} />
            </span>
          </button>

          <button
            type="button"
            className="mac-dock-item"
            onClick={() => onOpenWindow('assistente')}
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
            onClick={onPrintCV}
            aria-label="Currículo PDF"
          >
            <span className="mac-dock-tooltip">Currículo.pdf</span>
            <span
              className="mac-dock-icon mac-dock-squircle"
              style={{ background: 'linear-gradient(180deg, #ffffff 0%, #e5eaf2 100%)' }}
            >
              <XpIcon type="pdf" size={24} />
            </span>
          </button>
        </div>
      </footer>
    </>
  );
}
