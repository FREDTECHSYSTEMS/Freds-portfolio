import React from 'react';
import { XpIcon } from './XpIcons';

const LEFT_ITEMS = [
  { id: 'perfil', label: 'Meu Perfil', sub: 'Sobre mim e destaques', icon: 'computer' },
  { id: 'produtos', label: 'FGA Produtos', sub: 'FREDTECH, Plena Med, Bros Verse...', icon: 'folder' },
  { id: 'holding', label: 'FGA Holdings', sub: '4 empresas do ecossistema', icon: 'network' },
  { id: 'experiencia', label: 'Experiência Profissional', sub: 'FIEMG · AeC Contact Center', icon: 'briefcase' },
  { id: 'formacao', label: 'Formação & Certificações', sub: 'Senac Minas · UNOPAR', icon: 'education' },
  { id: 'habilidades', label: 'Habilidades', sub: 'Competências e idiomas', icon: 'skills' },
  { id: 'assistente', label: 'Assistente FGA', sub: 'Chat interativo Messenger XP', icon: 'assistant' },
];

export default function XpStartMenu({ isOpen, onOpenWindow, onPrintCV, onLogoff, onClose }) {
  if (!isOpen) return null;

  const handleOpen = (id) => {
    onOpenWindow(id);
    onClose();
  };

  return (
    <div
      className="xp-start-menu"
      role="menu"
      aria-label="Menu Iniciar"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Cabeçalho azul com foto do usuário */}
      <div className="xp-start-header">
        <img
          src="/frederico-perfil.jpg"
          alt="Frederico Goulart Abreu"
          className="xp-start-avatar"
        />
        <span className="xp-start-username">Frederico Goulart Abreu</span>
      </div>

      {/* Corpo em 2 colunas clássicas do XP */}
      <div className="xp-start-body">
        <div className="xp-start-left">
          {LEFT_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="xp-start-item"
              onClick={() => handleOpen(item.id)}
            >
              <XpIcon type={item.icon} size={28} />
              <div className="xp-start-item-text">
                <strong>{item.label}</strong>
                <span>{item.sub}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="xp-start-right">
          <button
            type="button"
            className="xp-start-place"
            onClick={() => {
              onClose();
              onPrintCV();
            }}
          >
            <XpIcon type="pdf" size={20} />
            <span>Baixar Currículo (PDF)</span>
          </button>

          <button
            type="button"
            className="xp-start-place"
            onClick={() => handleOpen('contato')}
          >
            <XpIcon type="mail" size={20} />
            <span>Suporte &amp; Contato</span>
          </button>

          <div className="xp-start-sep" />

          <a
            className="xp-start-place"
            href="https://www.linkedin.com/in/fredericogoulartabreupcd/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
          >
            <XpIcon type="network" size={20} />
            <span>LinkedIn</span>
          </a>

          <a
            className="xp-start-place"
            href="https://wa.me/5531997661377"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
          >
            <XpIcon type="assistant" size={20} />
            <span>WhatsApp</span>
          </a>

          <a
            className="xp-start-place"
            href="mailto:fgoulartabreu@outlook.com"
            onClick={onClose}
          >
            <XpIcon type="mail" size={20} />
            <span>Enviar E-mail</span>
          </a>

          <div className="xp-start-sep" />

          <div className="xp-start-brand-box">
            <img src="/icone-fga.png" alt="FGA Holding" />
            <div>
              <strong>FGA Holding</strong>
              <span>Portfólio XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rodapé com Fazer logoff */}
      <div className="xp-start-footer">
        <button
          type="button"
          className="xp-power-btn xp-logoff-btn"
          onClick={() => {
            onClose();
            onLogoff();
          }}
        >
          <span className="xp-power-ico">🔑</span>
          <span>Fazer logoff</span>
        </button>
      </div>
    </div>
  );
}
