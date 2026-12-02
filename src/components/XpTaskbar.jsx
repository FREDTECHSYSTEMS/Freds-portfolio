import React, { useState, useEffect } from 'react';
import { XpIcon, XpWindowsFlag } from './XpIcons';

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
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="xp-taskbar" role="navigation" aria-label="Barra de tarefas do Windows XP">
      <button
        type="button"
        className={`xp-start-btn ${isStartOpen ? 'is-open' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleStart();
        }}
        aria-expanded={isStartOpen}
      >
        <XpWindowsFlag size={18} />
        <span>Iniciar</span>
      </button>

      <div className="xp-task-list">
        {openWindows.map((win) => {
          const active = win.id === activeWindowId && !win.minimized;
          return (
            <button
              key={win.id}
              type="button"
              className={`xp-task-btn ${active ? 'is-active' : ''}`}
              onClick={() => onTaskClick(win.id)}
              title={win.title}
            >
              <XpIcon type={win.icon} size={16} />
              <span>{win.shortTitle}</span>
            </button>
          );
        })}
      </div>

      <div className="xp-tray">
        {showBalloon && (
          <div className="xp-balloon" role="status">
            <button
              type="button"
              className="xp-balloon-close"
              aria-label="Fechar aviso"
              onClick={onDismissBalloon}
            >
              ×
            </button>
            <div className="xp-balloon-title">
              <XpIcon type="assistant" size={16} />
              <strong>Bem-vindo ao Portfólio XP!</strong>
            </div>
            <p>
              Clique nos ícones da área de trabalho ou no botão <strong>Iniciar</strong> para explorar o
              portfólio de Frederico Goulart Abreu.
            </p>
          </div>
        )}

        <button
          type="button"
          className="xp-tray-icon"
          title="Abrir Assistente FGA"
          onClick={() => onOpenWindow('assistente')}
        >
          <XpIcon type="assistant" size={16} />
        </button>
        <button
          type="button"
          className="xp-tray-icon"
          title="Imprimir / Baixar Currículo (PDF)"
          onClick={onPrintCV}
        >
          <XpIcon type="pdf" size={16} />
        </button>
        <span className="xp-clock" title="Relógio do sistema">
          {timeStr}
        </span>
      </div>
    </footer>
  );
}
