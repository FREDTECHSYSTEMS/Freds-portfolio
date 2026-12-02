import React from 'react';

export function XpWindowsFlag({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="vistaRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF7A59" />
          <stop offset="100%" stopColor="#E13514" />
        </linearGradient>
        <linearGradient id="vistaGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A6E22E" />
          <stop offset="100%" stopColor="#5CA904" />
        </linearGradient>
        <linearGradient id="vistaBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#52C8FF" />
          <stop offset="100%" stopColor="#0080DC" />
        </linearGradient>
        <linearGradient id="vistaYellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE14D" />
          <stop offset="100%" stopColor="#F5A300" />
        </linearGradient>
      </defs>
      <path d="M2.5 4.8 C5.5 3.6 8.8 3.7 11.4 4.8 L10.3 11.1 C7.7 10.1 4.6 10.1 1.5 11.2 Z" fill="url(#vistaRed)" />
      <path d="M12.9 5.3 C15.8 6.4 19.1 6.4 22.0 5.2 L20.9 11.6 C18.0 12.7 14.8 12.7 11.8 11.6 Z" fill="url(#vistaGreen)" />
      <path d="M1.3 12.6 C4.4 11.5 7.5 11.5 10.1 12.5 L9.0 18.8 C6.4 17.8 3.3 17.8 0.3 18.9 Z" fill="url(#vistaBlue)" />
      <path d="M11.6 13.0 C14.6 14.1 17.8 14.1 20.7 13.0 L19.6 19.3 C16.7 20.4 13.5 20.4 10.5 19.3 Z" fill="url(#vistaYellow)" />
    </svg>
  );
}

export function XpIcon({ type, size = 32 }) {
  switch (type) {
    case 'computer':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpMon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65B8FF" />
              <stop offset="100%" stopColor="#1458C2" />
            </linearGradient>
            <linearGradient id="xpCase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#B8C4D4" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="36" height="27" rx="3" fill="url(#xpCase)" stroke="#485B73" strokeWidth="2" />
          <rect x="10" y="10" width="28" height="19" rx="1" fill="url(#xpMon)" stroke="#0B3B8C" strokeWidth="1.5" />
          <path d="M12 12 L24 12 L16 25 L12 25 Z" fill="rgba(255,255,255,0.28)" />
          <rect x="18" y="33" width="12" height="5" fill="#9BA8BA" stroke="#485B73" strokeWidth="1.5" />
          <rect x="12" y="38" width="24" height="4" rx="1.5" fill="url(#xpCase)" stroke="#485B73" strokeWidth="1.5" />
          <circle cx="38" cy="30" r="1.5" fill="#2ECC40" />
        </svg>
      );

    case 'folder':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpFoldBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE17D" />
              <stop offset="100%" stopColor="#E6A825" />
            </linearGradient>
            <linearGradient id="xpFoldFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF0A8" />
              <stop offset="55%" stopColor="#FFD24C" />
              <stop offset="100%" stopColor="#E09B19" />
            </linearGradient>
          </defs>
          <path d="M5 12 C5 10 6.5 9 8.5 9 L19 9 L23 13 L41 13 C42.6 13 44 14.3 44 16 L44 37 C44 38.7 42.6 40 41 40 L8 40 C6.3 40 5 38.7 5 37 Z" fill="url(#xpFoldBack)" stroke="#9E6B0C" strokeWidth="1.8" />
          <path d="M4 18 C4 16.5 5.2 15.5 6.8 15.5 L42.2 15.5 C43.8 15.5 44.8 16.7 44.5 18.2 L42.2 38 C42 39.2 40.9 40 39.6 40 L8.2 40 C6.8 40 5.7 39.1 5.5 37.8 Z" fill="url(#xpFoldFront)" stroke="#9E6B0C" strokeWidth="1.8" />
        </svg>
      );

    case 'network':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <radialGradient id="xpGlobe" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#8EE3FF" />
              <stop offset="55%" stopColor="#1E82E8" />
              <stop offset="100%" stopColor="#0C3F8C" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="23" r="17" fill="url(#xpGlobe)" stroke="#0A3475" strokeWidth="2" />
          <ellipse cx="24" cy="23" rx="8" ry="17" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
          <path d="M8 18 H40 M8 28 H40" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
          <path d="M16 14 C19 16 18 22 14 23 C12 24 12 18 16 14 Z" fill="#6BD15E" opacity="0.85" />
          <path d="M27 12 C32 13 35 18 33 25 C30 29 26 26 26 21 C26 17 24 14 27 12 Z" fill="#6BD15E" opacity="0.85" />
        </svg>
      );

    case 'briefcase':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpBrief" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D48B45" />
              <stop offset="100%" stopColor="#854815" />
            </linearGradient>
          </defs>
          <path d="M17 13 V10 C17 8.3 18.3 7 20 7 H28 C29.7 7 31 8.3 31 10 V13" fill="none" stroke="#5A2F0C" strokeWidth="3" />
          <rect x="5" y="13" width="38" height="27" rx="3" fill="url(#xpBrief)" stroke="#4E2708" strokeWidth="2" />
          <path d="M5 24 H43" stroke="#4E2708" strokeWidth="2" />
          <rect x="20" y="21" width="8" height="6" rx="1" fill="#FFD659" stroke="#7A5400" strokeWidth="1.5" />
        </svg>
      );

    case 'education':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpCap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B6DD4" />
              <stop offset="100%" stopColor="#16347A" />
            </linearGradient>
          </defs>
          <polygon points="24,8 44,18 24,28 4,18" fill="url(#xpCap)" stroke="#0D2254" strokeWidth="2" />
          <path d="M12 23 V33 C12 36 17.5 39 24 39 C30.5 39 36 36 36 33 V23 L24 29 Z" fill="#234BA6" stroke="#0D2254" strokeWidth="2" />
          <path d="M40 20 V34" stroke="#FFB900" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="35" r="2.5" fill="#FFB900" />
        </svg>
      );

    case 'skills':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpPanel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#C9D8EE" />
            </linearGradient>
          </defs>
          <rect x="6" y="7" width="36" height="34" rx="3" fill="url(#xpPanel)" stroke="#385B94" strokeWidth="2" />
          <rect x="6" y="7" width="36" height="8" rx="2" fill="#1F66D6" />
          <rect x="11" y="20" width="26" height="4" rx="1" fill="#D5DEE8" stroke="#8A9BB0" strokeWidth="1" />
          <rect x="12" y="21" width="18" height="2" fill="#2BB62B" />
          <rect x="11" y="28" width="26" height="4" rx="1" fill="#D5DEE8" stroke="#8A9BB0" strokeWidth="1" />
          <rect x="12" y="29" width="22" height="2" fill="#2BB62B" />
          <rect x="11" y="35" width="26" height="3" rx="1" fill="#D5DEE8" stroke="#8A9BB0" strokeWidth="1" />
          <rect x="12" y="36" width="14" height="1.5" fill="#2BB62B" />
        </svg>
      );

    case 'mail':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpEnv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D7E5F8" />
            </linearGradient>
          </defs>
          <rect x="5" y="11" width="38" height="26" rx="2" fill="url(#xpEnv)" stroke="#305791" strokeWidth="2" />
          <polyline points="6,12 24,26 42,12" fill="none" stroke="#2D66C4" strokeWidth="2.2" />
          <line x1="6" y1="36" x2="18" y2="23" stroke="#8BA8D1" strokeWidth="1.5" />
          <line x1="42" y1="36" x2="30" y2="23" stroke="#8BA8D1" strokeWidth="1.5" />
        </svg>
      );

    case 'assistant':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="xpMsnBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65D0FF" />
              <stop offset="100%" stopColor="#0C63C9" />
            </linearGradient>
            <linearGradient id="xpMsnGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9AF263" />
              <stop offset="100%" stopColor="#2A961D" />
            </linearGradient>
          </defs>
          <circle cx="19" cy="15" r="7" fill="url(#xpMsnBlue)" stroke="#0A458F" strokeWidth="1.8" />
          <path d="M8 36 C8 27 13 23 19 23 C25 23 30 27 30 36 Z" fill="url(#xpMsnBlue)" stroke="#0A458F" strokeWidth="1.8" />
          <circle cx="31" cy="18" r="6" fill="url(#xpMsnGreen)" stroke="#186111" strokeWidth="1.8" />
          <path d="M22 39 C22 31 26 27 31 27 C36 27 40 31 40 39 Z" fill="url(#xpMsnGreen)" stroke="#186111" strokeWidth="1.8" />
        </svg>
      );

    case 'pdf':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M10 5 H30 L38 13 V42 H10 Z" fill="#FFFFFF" stroke="#4D6180" strokeWidth="2" />
          <polygon points="30,5 38,13 30,13" fill="#CBD8EA" stroke="#4D6180" strokeWidth="1.5" />
          <rect x="13" y="21" width="22" height="10" rx="1.5" fill="#D93025" />
          <text x="24" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="Tahoma, sans-serif">
            CV
          </text>
          <line x1="14" y1="16" x2="26" y2="16" stroke="#8DA0BA" strokeWidth="2" />
          <line x1="14" y1="36" x2="34" y2="36" stroke="#8DA0BA" strokeWidth="2" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="4" fill="#3C8CE7" stroke="#0C459C" strokeWidth="2" />
        </svg>
      );
  }
}
