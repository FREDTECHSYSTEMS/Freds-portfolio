import React, { useId } from 'react';

let audioCtx = null;

export function playFredBotSound(freq = 520, dur = 0.12) {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.4, audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {
    // ignore audio errors
  }
}

export default function FredBotSvg({
  gesture = 'wave',
  state = 'idle',
  head = false,
  className = '',
  style = {},
}) {
  const uid = useId().replace(/:/g, '');
  const id = (name) => `${name}-${uid}`;
  const isSpeaking = state === 'speaking';
  const isListening = state === 'listening';
  const isThinking = state === 'thinking';
  const isHappyOrIdle = state === 'idle' || state === 'happy';
  const viewBox = head ? '52 14 196 176' : '0 0 300 340';

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`fredbot-svg bot-st-${state} bot-gs-${gesture} ${head ? 'is-head' : ''} ${className}`}
      style={style}
      role="img"
      aria-label="FRED-BOT, assistente de IA da FREDTECH"
    >
      <defs>
        <linearGradient id={id('shell')} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e3eaf2" />
          <stop offset="100%" stopColor="#a9b9ca" />
        </linearGradient>
        <linearGradient id={id('shellDark')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dbe4ee" />
          <stop offset="100%" stopColor="#8b9db1" />
        </linearGradient>
        <linearGradient id={id('visor')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a1220" />
          <stop offset="100%" stopColor="#02060d" />
        </linearGradient>
        <linearGradient id={id('teal')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0b3b44" />
        </linearGradient>
        <radialGradient id={id('aura')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('holo')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22e5ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#22e5ff" stopOpacity="0" />
        </radialGradient>
        <filter id={id('glow')} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {!head && (
        <circle cx="150" cy="190" r="148" fill={`url(#${id('aura')})`} className="bot-aura" />
      )}

      {!head && (
        <>
          <ellipse cx="150" cy="322" rx="70" ry="9" fill="#00e5ff" opacity="0.28" className="bot-ground" />
          <g className="bot-torso">
            <rect x="120" y="268" width="60" height="30" rx="14" fill="#0b1322" stroke="#1fd5ee" strokeOpacity="0.5" />
            <rect x="132" y="296" width="36" height="14" rx="7" fill="#0b1322" />
            <path
              d="M104 196 C104 182 124 176 150 176 C176 176 196 182 196 196 L204 254 C206 276 182 288 150 288 C118 288 94 276 96 254 Z"
              fill={`url(#${id('shell')})`}
              stroke="#9fb3c8"
              strokeWidth="1.6"
            />
            <path d="M112 244 Q150 262 188 244" stroke="#0b1322" strokeWidth="7" strokeLinecap="round" fill="none" />
            <g filter={`url(#${id('glow')})`} className="bot-chest-logo">
              <polygon
                points="150,196 171,208 171,232 150,244 129,232 129,208"
                fill={`url(#${id('teal')})`}
                stroke="#22e5ff"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <polygon points="150,211 164,220 150,229 136,220" fill="#ffffff" />
            </g>
          </g>

          <g className="bot-arm-left">
            <circle cx="100" cy="196" r="16" fill="#0b1322" stroke="#1fd5ee" strokeOpacity="0.55" />
            <circle cx="100" cy="196" r="10" fill={`url(#${id('shellDark')})`} />
            <path d="M96 204 L62 236" stroke="#dfe7f0" strokeWidth="22" strokeLinecap="round" />
            <path d="M96 204 L62 236" stroke="#9fb3c8" strokeWidth="22" strokeLinecap="round" strokeOpacity="0.35" />
            <circle cx="78" cy="221" r="9" fill="#0b1322" />
            <g>
              <ellipse cx="52" cy="244" rx="20" ry="12" fill={`url(#${id('shell')})`} stroke="#9fb3c8" />
              <path d="M38 242 L28 236 M44 247 L32 248 M52 249 L44 258" stroke="#0b1322" strokeWidth="5" strokeLinecap="round" />
            </g>
            <g className="bot-holo">
              <ellipse cx="52" cy="210" rx="30" ry="9" fill="none" stroke="#22e5ff" strokeOpacity="0.7" strokeWidth="1.6" className="bot-holo-ring" />
              <ellipse cx="52" cy="200" rx="26" ry="7" fill="none" stroke="#22e5ff" strokeOpacity="0.45" strokeWidth="1.2" className="bot-holo-ring r2" />
              <circle cx="52" cy="190" r="34" fill={`url(#${id('holo')})`} />
              <polygon
                points="52,166 74,178 74,202 52,214 30,202 30,178"
                fill={`url(#${id('teal')})`}
                stroke="#22e5ff"
                strokeWidth="1.6"
                strokeLinejoin="round"
                filter={`url(#${id('glow')})`}
              />
              <polygon points="52,181 66,190 52,199 38,190" fill="#ffffff" />
            </g>
          </g>

          <g className="bot-arm-right">
            <circle cx="200" cy="196" r="16" fill="#0b1322" stroke="#1fd5ee" strokeOpacity="0.55" />
            <circle cx="200" cy="196" r="10" fill={`url(#${id('shellDark')})`} />
            <path d="M204 204 L240 226" stroke="#dfe7f0" strokeWidth="22" strokeLinecap="round" />
            <path d="M204 204 L240 226" stroke="#9fb3c8" strokeWidth="22" strokeLinecap="round" strokeOpacity="0.35" />
            <circle cx="222" cy="215" r="9" fill="#0b1322" />
            <g className="bot-thumb">
              <rect x="237" y="190" width="38" height="40" rx="14" fill={`url(#${id('shell')})`} stroke="#9fb3c8" />
              <rect x="249" y="168" width="13" height="30" rx="6.5" fill={`url(#${id('shell')})`} stroke="#9fb3c8" />
              <path d="M243 207 H270 M243 217 H270" stroke="#0b1322" strokeWidth="3.4" strokeLinecap="round" />
            </g>
          </g>

          <rect x="134" y="164" width="32" height="18" rx="7" fill="#0b1322" />
        </>
      )}

      <g className="bot-head">
        <g>
          <ellipse cx="66" cy="104" rx="15" ry="28" fill={`url(#${id('shell')})`} stroke="#8fa3b8" strokeWidth="1.4" />
          <ellipse cx="68" cy="104" rx="10" ry="22" fill="#0b1322" />
          <ellipse cx="68" cy="104" rx="6" ry="15" fill="none" stroke="#22e5ff" strokeWidth="2.6" className="bot-ear-ring" filter={`url(#${id('glow')})`} />
          <ellipse cx="234" cy="104" rx="15" ry="28" fill={`url(#${id('shell')})`} stroke="#8fa3b8" strokeWidth="1.4" />
          <ellipse cx="232" cy="104" rx="10" ry="22" fill="#0b1322" />
          <ellipse cx="232" cy="104" rx="6" ry="15" fill="none" stroke="#22e5ff" strokeWidth="2.6" className="bot-ear-ring" filter={`url(#${id('glow')})`} />
        </g>

        <rect x="72" y="30" width="156" height="140" rx="66" fill={`url(#${id('shell')})`} stroke="#9fb3c8" strokeWidth="1.6" />
        <path d="M112 38 Q150 26 188 38 L178 54 Q150 46 122 54 Z" fill="#0b1322" />
        <path d="M96 52 Q112 38 132 34" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.9" fill="none" />
        <rect x="86" y="60" width="128" height="88" rx="38" fill={`url(#${id('visor')})`} stroke="#0e2a40" strokeWidth="2" />
        <path d="M102 74 Q124 64 150 66" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="5" strokeLinecap="round" fill="none" />

        <g filter={`url(#${id('glow')})`} className={`bot-eyes ${isThinking ? 'look-up' : ''} ${isListening ? 'wide' : ''}`}>
          {isHappyOrIdle ? (
            <path d="M110 102 Q124 84 140 100" stroke="#5ff1ff" strokeWidth="6" strokeLinecap="round" fill="none" className="bot-eye-wink" />
          ) : (
            <ellipse cx="124" cy="100" rx="10" ry="15" fill="#5ff1ff" className="bot-eye" />
          )}
          <ellipse cx="180" cy="100" rx="10" ry="15" fill="#7ff6ff" className="bot-eye" />
        </g>

        <g filter={`url(#${id('glow')})`}>
          {isSpeaking ? (
            <ellipse cx="152" cy="128" rx="14" ry="7" fill="#5ff1ff" className="bot-mouth-talk" />
          ) : isThinking ? (
            <path d="M140 130 H164" stroke="#5ff1ff" strokeWidth="5.5" strokeLinecap="round" />
          ) : (
            <path d="M138 124 Q154 140 174 122" stroke="#5ff1ff" strokeWidth="6" strokeLinecap="round" fill="none" />
          )}
        </g>
      </g>
    </svg>
  );
}
