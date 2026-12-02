import React, { useState, useEffect } from 'react';
import FredBotSvg, { playFredBotSound } from './FredBotSvg';
import { XpIcon } from './XpIcons';

export default function VistaSidebar({
  onOpenWindow,
  onPrintCV,
  isFredBotOpen,
  onToggleFredBot,
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6;
  const hourDeg = hours * 30;

  const dayNum = now.getDate();
  const monthStr = now
    .toLocaleDateString('pt-BR', { month: 'short' })
    .replace('.', '')
    .toUpperCase();
  const weekdayStr = now.toLocaleDateString('pt-BR', { weekday: 'long' });

  return (
    <aside
      className="vista-sidebar"
      aria-label="Windows Vista Sidebar"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Gadget 1: Relógio Analógico clássico do Windows Vista */}
      <div className="vista-gadget vista-clock-gadget" title="Relógio Windows Vista">
        <div className="vista-analog-face">
          {[...Array(12)].map((_, idx) => (
            <span
              key={idx}
              className={`vista-clock-tick ${idx % 3 === 0 ? 'is-major' : ''}`}
              style={{ transform: `rotate(${idx * 30}deg)` }}
            />
          ))}
          <span
            className="vista-clock-hand vista-hand-hour"
            style={{ transform: `rotate(${hourDeg}deg)` }}
          />
          <span
            className="vista-clock-hand vista-hand-min"
            style={{ transform: `rotate(${minDeg}deg)` }}
          />
          <span
            className="vista-clock-hand vista-hand-sec"
            style={{ transform: `rotate(${secDeg}deg)` }}
          />
          <span className="vista-clock-pin" />
        </div>
        <div className="vista-clock-caption">Contagem · MG</div>
      </div>

      {/* Gadget 2: Calendário clássico Vista */}
      <div className="vista-gadget vista-calendar-gadget">
        <div className="vista-cal-top">{monthStr}</div>
        <div className="vista-cal-day">{dayNum}</div>
        <div className="vista-cal-week">{weekdayStr}</div>
      </div>

      {/* Gadget 3: FRED-BOT como Widget do Sistema Windows Vista */}
      <div
        className={`vista-gadget vista-fredbot-gadget ${isFredBotOpen ? 'is-active' : ''}`}
        role="button"
        tabIndex={0}
        title="Clique para abrir o widget FRED-BOT IA"
        onClick={() => {
          playFredBotSound(620, 0.08);
          onToggleFredBot(!isFredBotOpen);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            playFredBotSound(620, 0.08);
            onToggleFredBot(!isFredBotOpen);
          }
        }}
      >
        <div className="vista-fredbot-gadget-bar">
          <span className="vista-fredbot-dot" />
          <strong>FRED-BOT</strong>
          <span className="vista-fredbot-badge">IA</span>
        </div>

        <div className="vista-fredbot-stage">
          <FredBotSvg
            gesture={isFredBotOpen ? 'thumbsup' : 'wave'}
            state={isFredBotOpen ? 'happy' : 'idle'}
            className="vista-fredbot-mini-svg"
          />
        </div>

        <div className="vista-fredbot-status">
          {isFredBotOpen ? 'Assistente aberto' : 'Assistente do Sistema'}
        </div>

        <div className="vista-gadget-actions">
          <button
            type="button"
            className="vista-gadget-btn vista-gadget-btn-cyan"
            onClick={(e) => {
              e.stopPropagation();
              playFredBotSound(620, 0.08);
              onToggleFredBot(!isFredBotOpen);
            }}
          >
            <span>{isFredBotOpen ? 'Fechar Chat' : 'Conversar'}</span>
          </button>
          <button
            type="button"
            className="vista-gadget-btn"
            onClick={(e) => {
              e.stopPropagation();
              onPrintCV();
            }}
          >
            <XpIcon type="pdf" size={13} />
            <span>Currículo PDF</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
