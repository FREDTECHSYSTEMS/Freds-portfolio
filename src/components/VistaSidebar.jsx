import React, { useState, useEffect } from 'react';
import FredBotSvg, { playFredBotSound } from './FredBotSvg';
import { XpIcon } from './XpIcons';

function mapWeatherCode(code, isDay) {
  if (code === 0) return { label: isDay ? 'Ensolarado' : 'Céu limpo', icon: isDay ? '☀️' : '🌙' };
  if (code <= 2) return { label: 'Parcialmente nublado', icon: isDay ? '⛅' : '☁️' };
  if (code === 3) return { label: 'Nublado', icon: '☁️' };
  if (code === 45 || code === 48) return { label: 'Neblina', icon: '🌫️' };
  if (code >= 51 && code <= 67) return { label: 'Chuva', icon: '🌧️' };
  if (code >= 80 && code <= 82) return { label: 'Pancadas', icon: '🌦️' };
  if (code >= 95) return { label: 'Tempestade', icon: '⛈️' };
  return { label: 'Tempo aberto', icon: isDay ? '🌤️' : '🌙' };
}

export default function VistaSidebar({
  onOpenWindow,
  onPrintCV,
  isFredBotOpen,
  onToggleFredBot,
}) {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState({
    temp: 25,
    min: 18,
    max: 28,
    humidity: 62,
    label: 'Parcialmente nublado',
    icon: '⛅',
    isDay: true,
    live: false,
  });

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchWeather = async () => {
      try {
        const url =
          'https://api.open-meteo.com/v1/forecast?latitude=-19.9317&longitude=-44.0536&current=temperature_2m,relative_humidity_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FSao_Paulo';
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !data?.current) return;
        const isDay = data.current.is_day === 1;
        const mapped = mapWeatherCode(data.current.weather_code, isDay);
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          min: Math.round(data.daily?.temperature_2m_min?.[0] ?? data.current.temperature_2m - 4),
          max: Math.round(data.daily?.temperature_2m_max?.[0] ?? data.current.temperature_2m + 3),
          humidity: Math.round(data.current.relative_humidity_2m ?? 60),
          label: mapped.label,
          icon: mapped.icon,
          isDay,
          live: true,
        });
      } catch {
        // fallback silencioso mantém previsão padrão
      }
    };
    fetchWeather();
    const refresh = setInterval(fetchWeather, 15 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(refresh);
    };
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
      aria-label="Widgets do FREDTECH OS"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Gadget 1: Relógio Analógico do FREDTECH OS */}
      <div className="vista-gadget vista-clock-gadget" title="Relógio FREDTECH OS">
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

      {/* Gadget 2: Clima / Tempo em tempo real (Aero Glass) */}
      <div
        className={`vista-gadget vista-weather-gadget ${weather.isDay ? 'is-day' : 'is-night'}`}
        title={`Clima em Contagem, MG · Umidade ${weather.humidity}%`}
      >
        <div className="vista-weather-top">
          <span className="vista-weather-city">Contagem, MG</span>
          <span className="vista-weather-icon" aria-hidden="true">
            {weather.icon}
          </span>
        </div>
        <div className="vista-weather-main">
          <strong className="vista-weather-temp">{weather.temp}°C</strong>
          <div className="vista-weather-range">
            <span>↑{weather.max}°</span>
            <span>↓{weather.min}°</span>
          </div>
        </div>
        <div className="vista-weather-desc">{weather.label}</div>
        <div className="vista-weather-meta">💧 {weather.humidity}% · {weather.live ? 'Ao vivo' : 'Local'}</div>
      </div>

      {/* Gadget 3: Calendário clássico */}
      <div className="vista-gadget vista-calendar-gadget">
        <div className="vista-cal-top">{monthStr}</div>
        <div className="vista-cal-day">{dayNum}</div>
        <div className="vista-cal-week">{weekdayStr}</div>
      </div>

      {/* Gadget 4: FRED-BOT como Widget do Sistema */}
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
