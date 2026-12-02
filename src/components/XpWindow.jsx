import React, { useRef, useEffect } from 'react';
import { XpIcon } from './XpIcons';

export default function XpWindow({
  win,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
  onOpenWindow,
  onPrintCV,
  children,
}) {
  const dragState = useRef(null);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!dragState.current) return;
      const { startX, startY, origX, origY } = dragState.current;
      const nextX = Math.max(-240, Math.min(window.innerWidth - 120, origX + (e.clientX - startX)));
      const nextY = Math.max(28, Math.min(window.innerHeight - 96, origY + (e.clientY - startY)));
      onMove(win.id, { x: nextX, y: nextY });
    };

    const handlePointerUp = () => {
      dragState.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [win.id, onMove]);

  if (win.minimized) return null;

  const handleTitleMouseDown = (e) => {
    if (e.target.closest('.mac-traffic-lights') || e.target.closest('button')) return;
    onFocus(win.id);
    if (win.maximized || window.innerWidth <= 768) return;
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.pos.x,
      origY: Math.max(36, win.pos.y),
    };
  };

  const style = win.maximized
    ? { zIndex: win.zIndex }
    : {
        left: `${win.pos.x}px`,
        top: `${Math.max(38, win.pos.y)}px`,
        width: `${win.size.width}px`,
        height: `${win.size.height}px`,
        zIndex: win.zIndex,
      };

  const breadcrumbParts = win.address.split('\\').filter(Boolean);

  return (
    <section
      className={`xp-window ${isActive ? 'is-active' : 'is-inactive'} ${win.maximized ? 'is-maximized' : ''}`}
      style={style}
      onMouseDown={() => onFocus(win.id)}
      aria-label={win.title}
    >
      {/* Barra de título macOS (Semáforo à esquerda + Título centralizado + Ações à direita) */}
      <div
        className="xp-titlebar"
        onPointerDown={handleTitleMouseDown}
        onDoubleClick={() => onMaximize(win.id)}
      >
        <div className="mac-traffic-lights">
          <button
            type="button"
            className="mac-tl mac-tl-close"
            title="Fechar"
            aria-label="Fechar"
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
          >
            <span>×</span>
          </button>
          <button
            type="button"
            className="mac-tl mac-tl-min"
            title="Minimizar"
            aria-label="Minimizar"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
          >
            <span>−</span>
          </button>
          <button
            type="button"
            className="mac-tl mac-tl-max"
            title={win.maximized ? 'Restaurar' : 'Maximizar'}
            aria-label={win.maximized ? 'Restaurar' : 'Maximizar'}
            onClick={(e) => {
              e.stopPropagation();
              onMaximize(win.id);
            }}
          >
            <span>+</span>
          </button>
        </div>

        <div className="mac-nav-inline">
          <button
            type="button"
            className="mac-toolbar-btn"
            onClick={() => onOpenWindow('perfil')}
            title="Voltar para Meu Perfil"
            aria-label="Voltar"
          >
            ‹
          </button>
          <button
            type="button"
            className="mac-toolbar-btn"
            onClick={() => onOpenWindow('produtos')}
            title="Ir para FGA Produtos"
            aria-label="Avançar"
          >
            ›
          </button>
        </div>

        <div className="xp-titlebar-left">
          <XpIcon type={win.icon} size={16} />
          <span className="xp-title-text">{win.title}</span>
        </div>

        <div className="mac-title-actions">
          <button
            type="button"
            className="mac-pill-action"
            onClick={onPrintCV}
            title="Imprimir / Salvar Currículo em PDF"
          >
            PDF
          </button>
          <button
            type="button"
            className="mac-pill-action"
            onClick={() => onOpenWindow('assistente')}
            title="Abrir FRED-BOT IA"
          >
            🔍
          </button>
        </div>
      </div>

      {/* Corpo da janela */}
      <div className="xp-window-body">{children}</div>

      {/* Barra de Caminho (Path Bar) clássica do macOS Finder */}
      <div className="xp-statusbar">
        <div className="vista-breadcrumbs">
          <span className="vista-crumb">Macintosh HD</span>
          {breadcrumbParts.map((part, idx) => (
            <React.Fragment key={idx}>
              <span className="vista-crumb-sep">›</span>
              <span className="vista-crumb">{part}</span>
            </React.Fragment>
          ))}
        </div>
        <span className="xp-status-right">FGA Holding · FREDTECH OS</span>
      </div>
    </section>
  );
}
