import React, { useState, useEffect } from 'react';
import { XpIcon } from './XpIcons';

export default function VistaSidebar({ onOpenWindow, onPrintCV }) {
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

      {/* Gadget 3: FGA Holding Quick Widget */}
      <div className="vista-gadget vista-fga-gadget">
        <div className="vista-fga-gadget-head">
          <img src="/icone-fga.png" alt="FGA Holding" />
          <div>
            <strong>FGA Holding</strong>
            <span>Aero Status</span>
          </div>
        </div>
        <div className="vista-gadget-actions">
          <button
            type="button"
            className="vista-gadget-btn"
            onClick={() => onOpenWindow('assistente')}
          >
            <XpIcon type="assistant" size={14} />
            <span>Assistente FGA</span>
          </button>
          <button type="button" className="vista-gadget-btn" onClick={onPrintCV}>
            <XpIcon type="pdf" size={14} />
            <span>Currículo PDF</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
