import { useState, useEffect } from 'react';

export function getFiemgDuration(now = new Date()) {
  const startYear = 2021;
  const startMonth = 10; // Novembro (0-indexed)
  const totalMonths = Math.max(
    60,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() - startMonth)
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years <= 5 && months <= 2) {
    return '5 anos';
  }

  const yPart = years > 0 ? `${years} ${years === 1 ? 'ano' : 'anos'}` : '';
  const mPart = months > 0 ? `${months} ${months === 1 ? 'mês' : 'meses'}` : '';
  return [yPart, mPart].filter(Boolean).join(' e ');
}

export function getTotalExperienceYears(now = new Date()) {
  const fiemgMonths = Math.max(
    60,
    (now.getFullYear() - 2021) * 12 + (now.getMonth() - 10)
  );
  const aecMonths = 29; // Jul 2019 — Nov 2021
  return Math.max(7, Math.floor((fiemgMonths + aecMonths) / 12));
}

let cachedRepos = null;
let cachedAt = null;

export function useLiveGitHubRepos() {
  const [repos, setRepos] = useState(cachedRepos || []);
  const [syncedAt, setSyncedAt] = useState(cachedAt);

  useEffect(() => {
    let active = true;
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          'https://api.github.com/users/FREDTECHSYSTEMS/repos?per_page=100&sort=updated'
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !Array.isArray(data)) return;
        const filtered = data
          .filter((r) => !r.fork && r.name.toLowerCase() !== 'fredtechsystems')
          .map((r) => ({
            id: r.id,
            name: r.name,
            desc: r.description || (r.language ? `Projeto em ${r.language}` : 'Projeto FREDTECH'),
            language: r.language || '',
            url: r.homepage || r.html_url,
            repoUrl: r.html_url,
            updatedAt: r.updated_at,
          }));
        cachedRepos = filtered;
        cachedAt = new Date();
        setRepos(filtered);
        setSyncedAt(cachedAt);
      } catch {
        // fallback silencioso mantém dados locais do portfólio
      }
    };

    fetchRepos();
    const interval = setInterval(fetchRepos, 10 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return { repos, syncedAt };
}
