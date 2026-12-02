import React, { useState } from 'react';
import { XpIcon } from './XpIcons';

const LEFT_ITEMS = [
  { id: 'perfil', label: 'Meu Perfil', sub: 'Sobre mim e destaques', icon: 'computer' },
  { id: 'produtos', label: 'FGA Produtos', sub: 'Scholarium, ORACULUM®, PDFlex...', icon: 'folder' },
  { id: 'holding', label: 'FGA Holdings', sub: '4 empresas do ecossistema', icon: 'network' },
  { id: 'experiencia', label: 'Experiência Profissional', sub: 'FIEMG · AeC Contact Center', icon: 'briefcase' },
  { id: 'formacao', label: 'Formação & Certificações', sub: 'Senac Minas · UNOPAR', icon: 'education' },
  { id: 'habilidades', label: 'Habilidades', sub: 'Competências e idiomas', icon: 'skills' },
  { id: 'assistente', label: 'FRED-BOT', sub: 'Assistente IA do FREDTECH OS', icon: 'assistant' },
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
    ? LEFT_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(query) ||
          item.sub.toLowerCase().includes(query)
      )
    : LEFT_ITEMS;

  return (
    <div
      className="xp-start-menu"
      role="menu"
      aria-label="Menu Iniciar do FREDTECH OS"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Avatar flutuante em moldura de vidro (assinatura clássica do Windows Vista) */}
      <div className="vista-start-avatar-frame">
        <img
          src="/frederico-perfil.jpg"
          alt="Frederico Goulart Abreu"
          className="xp-start-avatar"
        />
      </div>

      {/* Corpo em 2 colunas (Branco + Pesquisa à esquerda | Vidro Escuro à direita) */}
      <div className="xp-start-body">
        <div className="xp-start-left">
          <div className="vista-start-items">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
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
              ))
            ) : (
              <div className="vista-start-empty">Nenhum programa encontrado.</div>
            )}
          </div>

          {/* Barra "Iniciar Pesquisa" do Windows Vista */}
          <div className="vista-start-search">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Iniciar Pesquisa"
              aria-label="Pesquisar no menu iniciar"
            />
            <span className="vista-search-icon" aria-hidden="true">🔍</span>
          </div>
        </div>

        <div className="xp-start-right">
          <div className="xp-start-username">Frederico G. Abreu</div>

          <button
            type="button"
            className="xp-start-place"
            onClick={() => {
              onClose();
              onPrintCV();
            }}
          >
            <XpIcon type="pdf" size={18} />
            <span>Currículo (PDF)</span>
          </button>

          <button
            type="button"
            className="xp-start-place"
            onClick={() => handleOpen('contato')}
          >
            <XpIcon type="mail" size={18} />
            <span>Suporte &amp; Contato</span>
          </button>

          <div className="xp-start-sep" />

          <a
            className="xp-start-place"
            href="https://github.com/FREDTECHSYSTEMS?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
          >
            <XpIcon type="folder" size={18} />
            <span>GitHub (Projetos)</span>
          </a>

          <a
            className="xp-start-place"
            href="https://www.linkedin.com/in/fredericogoulartabreupcd/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
          >
            <XpIcon type="network" size={18} />
            <span>LinkedIn</span>
          </a>

          <a
            className="xp-start-place"
            href="https://wa.me/5531997661377"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
          >
            <XpIcon type="assistant" size={18} />
            <span>WhatsApp</span>
          </a>

          <a
            className="xp-start-place"
            href="mailto:fgoulartabreu@outlook.com"
            onClick={onClose}
          >
            <XpIcon type="mail" size={18} />
            <span>Enviar E-mail</span>
          </a>

          <div className="xp-start-sep" />

          <div className="xp-start-brand-box">
            <img src="/icone-fga.png" alt="FGA Holding" />
            <div>
              <strong>FGA Holding</strong>
              <span>FREDTECH OS</span>
            </div>
          </div>

          {/* Botão de energia / Fazer logoff no rodapé direito */}
          <div className="xp-start-footer">
            <button
              type="button"
              className="xp-power-btn xp-logoff-btn"
              onClick={() => {
                onClose();
                onLogoff();
              }}
              title="Bloquear / Fazer logoff"
            >
              <span className="xp-power-ico">⏻</span>
              <span>Bloquear / Logoff</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
