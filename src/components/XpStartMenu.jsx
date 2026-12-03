import React, { useState } from 'react';
import { XpIcon } from './XpIcons';
import { LockClosedIcon } from './HeroIcons';

const MENU_ITEMS = [
  { id: 'perfil', label: 'Sobre Este Portfólio', sub: 'Meu Perfil · Frederico', icon: 'computer' },
  { id: 'produtos', label: 'FGA Produtos', sub: 'Scholarium, ORACULUM®, PDFlex...', icon: 'folder' },
  { id: 'holding', label: 'FGA Holdings', sub: '4 empresas do ecossistema', icon: 'network' },
  { id: 'experiencia', label: 'Experiência Profissional', sub: 'FIEMG · AeC Contact Center', icon: 'briefcase' },
  { id: 'formacao', label: 'Formação & Certificações', sub: 'Senac Minas · UNOPAR', icon: 'education' },
  { id: 'habilidades', label: 'Preferências (Habilidades)', sub: 'Competências e idiomas', icon: 'skills' },
  { id: 'assistente', label: 'FRED-BOT IA', sub: 'Assistente do FGA OS', icon: 'assistant' },
];

export default function XpStartMenu({ isOpen, onOpenWindow, onPrintCV, onLogoff, onClose }) {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const handleOpen = (id) => {
    setSearch('');
    onOpenWindow(id);
    onClose();
  };

  const query = search.trim().toLowerCase();
  const filteredItems = query
    ? MENU_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(query) ||
          item.sub.toLowerCase().includes(query)
      )
    : MENU_ITEMS;

  return (
    <div
      className="mac-apple-menu"
      role="menu"
      aria-label="Menu do sistema FGA OS"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mac-menu-profile">
        <img src="/frederico-perfil.jpg" alt="Frederico Goulart Abreu" />
        <div>
          <strong>Frederico Goulart Abreu</strong>
          <span>FGA OS · FGA Holding</span>
        </div>
      </div>

      <div className="mac-menu-search">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar no Spotlight..."
          aria-label="Buscar no Spotlight"
        />
      </div>

      <div className="mac-menu-list">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="mac-menu-row"
              onClick={() => handleOpen(item.id)}
            >
              <XpIcon type={item.icon} size={18} />
              <span>{item.label}</span>
            </button>
          ))
        ) : (
          <div className="mac-menu-empty">Nenhum resultado.</div>
        )}
      </div>

      <div className="mac-menu-sep" />

      <div className="mac-menu-list">
        <button
          type="button"
          className="mac-menu-row"
          onClick={() => {
            onClose();
            onPrintCV();
          }}
        >
          <XpIcon type="pdf" size={18} />
          <span>Baixar Currículo (PDF)</span>
        </button>

        <a
          className="mac-menu-row"
          href="https://github.com/FREDTECHSYSTEMS?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
        >
          <XpIcon type="folder" size={18} />
          <span>GitHub (Projetos) ↗</span>
        </a>

        <a
          className="mac-menu-row"
          href="https://www.linkedin.com/in/fredericogoulartabreupcd/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
        >
          <XpIcon type="network" size={18} />
          <span>LinkedIn ↗</span>
        </a>

        <a
          className="mac-menu-row"
          href="https://wa.me/5531997661377"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
        >
          <XpIcon type="assistant" size={18} />
          <span>WhatsApp ↗</span>
        </a>
      </div>

      <div className="mac-menu-sep" />

      <button
        type="button"
        className="mac-menu-row mac-menu-lock"
        onClick={() => {
          onClose();
          onLogoff();
        }}
      >
        <LockClosedIcon size={17} />
        <span>Bloquear Tela...</span>
      </button>
    </div>
  );
}
