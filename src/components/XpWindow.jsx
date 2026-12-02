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
      const nextY = Math.max(0, Math.min(window.innerHeight - 72, origY + (e.clientY - startY)));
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
    if (e.target.closest('.xp-title-controls')) return;
    onFocus(win.id);
    if (win.maximized || window.innerWidth <= 768) return;
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.pos.x,
      origY: win.pos.y,
    };
  };

  const style = win.maximized
    ? { zIndex: win.zIndex }
    : {
        left: `${win.pos.x}px`,
        top: `${win.pos.y}px`,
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
      {/* Barra de título Windows Vista Aero Glass */}
      <div
        className="xp-titlebar"
        onPointerDown={handleTitleMouseDown}
        onDoubleClick={() => onMaximize(win.id)}
      >
        <div className="xp-titlebar-left">
          <XpIcon type={win.icon} size={17} />
          <span className="xp-title-text">{win.title}</span>
        </div>
        <div className="xp-title-controls">
          <button
            type="button"
            className="xp-ctrl-btn xp-ctrl-min"
            title="Minimizar"
            aria-label="Minimizar"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
          >
            <span className="xp-glyph-min" />
          </button>
          <button
            type="button"
            className="xp-ctrl-btn xp-ctrl-max"
            title={win.maximized ? 'Restaurar' : 'Maximizar'}
            aria-label={win.maximized ? 'Restaurar' : 'Maximizar'}
            onClick={(e) => {
              e.stopPropagation();
              onMaximize(win.id);
            }}
          >
            <span className={win.maximized ? 'xp-glyph-restore' : 'xp-glyph-max'} />
          </button>
          <button
            type="button"
            className="xp-ctrl-btn xp-ctrl-close"
            title="Fechar"
            aria-label="Fechar"
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
          >
            <span className="xp-glyph-close">×</span>
          </button>
        </div>
      </div>

      {/* Container interno branco/cristal dentro da moldura Aero Glass */}
      <div className="vista-window-inner">
        {/* Barra de Navegação e Breadcrumbs do Windows Vista Explorer */}
        <div className="xp-addressbar">
          <div className="vista-nav-btns">
            <button
              type="button"
              className="vista-nav-orb"
              onClick={() => onOpenWindow('perfil')}
              title="Voltar para Meu Perfil"
              aria-label="Voltar"
            >
              ‹
            </button>
            <button
              type="button"
              className="vista-nav-orb"
              onClick={() => onOpenWindow('produtos')}
              title="Avançar para Produtos FGA"
              aria-label="Avançar"
            >
              ›
            </button>
          </div>
          <div className="xp-address-input">
            <XpIcon type={win.icon} size={14} />
            <div className="vista-breadcrumbs">
              {breadcrumbParts.map((part, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="vista-crumb-sep">▸</span>}
                  <span className="vista-crumb">{part}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="xp-go-btn"
            onClick={() => onOpenWindow('assistente')}
            title="Pesquisar no Assistente FGA"
          >
            🔍 Pesquisar
          </button>
        </div>

        {/* Barra de Comandos Verde-Água do Windows Vista Explorer */}
        <div className="xp-menubar">
          <button type="button" className="xp-menu-item" onClick={() => onOpenWindow('perfil')}>
            Organizar ▾
          </button>
          <button type="button" className="xp-menu-item" onClick={onPrintCV}>
            Imprimir CV
          </button>
          <button type="button" className="xp-menu-item" onClick={() => onOpenWindow('produtos')}>
            Produtos FGA
          </button>
          <button type="button" className="xp-menu-item" onClick={() => onOpenWindow('holding')}>
            Holdings
          </button>
          <button type="button" className="xp-menu-item" onClick={() => onOpenWindow('assistente')}>
            Ajuda
          </button>
        </div>

        {/* Corpo da janela */}
        <div className="xp-window-body">{children}</div>

        {/* Painel de Detalhes (Details Pane) clássico do Windows Vista */}
        <div className="xp-statusbar">
          <span className="vista-status-left">
            <XpIcon type={win.icon} size={14} />
            <span>{win.shortTitle} · Frederico Goulart Abreu</span>
          </span>
          <span className="xp-status-right">FGA Holding · Windows Vista</span>
        </div>
      </div>
    </section>
  );
}
