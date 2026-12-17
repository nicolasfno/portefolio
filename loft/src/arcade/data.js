import { Profile } from '../data/content.js';

export const W = 960;
export const H = 540;
export const PLAYER_Y = 478;
export const PLAYER_MIN_X = 34;
export const PLAYER_MAX_X = W - 34;

export const CARTRIDGES = [
  {
    id: 'shipit', num: '01', name: 'SHIP IT!', genre: "SHOOT'EM UP", state: 'JOUABLE', available: true,
    pitch: 'Élimine les bugs avant la mise en production.',
    desc: "Tu pilotes le vaisseau NF. et tu nettoies le build. Chaque palier de score débloque un projet. Un bug qui passe en bas ou qui te percute coûte une vie.",
    controls: '← → ou A / D · glisse sur mobile',
    note: 'Démo · 1 à 2 min'
  },
  {
    id: 'neonbreaker', num: '02', name: 'NEON BREAKER', genre: 'CASSE-BRIQUES', state: 'EN ATELIER', available: false,
    pitch: 'Casse le build, brique par brique.',
    desc: "Un casse-briques néon où chaque tableau compile un projet. La cartouche est en préparation : les projets actuels seront aussi à débloquer ici.",
    controls: 'Souris ou doigt · à venir'
  },
  {
    id: 'debugrush', num: '03', name: 'DEBUG RUSH', genre: 'PUZZLE CODE', state: 'EN ATELIER', available: false,
    pitch: 'Trouve le bug avant la fin du chrono.',
    desc: "Des mini-défis de code inspirés des projets, avec timer et combos. Une cartouche pensée pour montrer le côté développeur.",
    controls: 'Clavier ou tactile · à venir'
  },
  {
    id: 'pixelloft', num: '04', name: 'PIXEL LOFT', genre: 'PLATEFORME', state: 'EN ATELIER', available: false,
    pitch: 'Une petite plateforme dans le loft.',
    desc: "Un platformer pixel-art où chaque salle raconte un projet. La cartouche la plus narrative, prévue pour plus tard.",
    controls: 'Flèches · à venir'
  }
];

const PROJECT_MISSIONS = Profile.projects.map((p, i) => ({
  idx: i,
  title: p.titre,
  tag: p.tag,
  text: p.texte,
  score: 80 + i * 130,
  future: false
}));

const FUTURE_MISSION = {
  idx: Profile.projects.length,
  title: '???',
  tag: 'FUTUR PROJET',
  text: 'Un nouveau projet se prépare.',
  score: 80 + Profile.projects.length * 130,
  future: true
};

export const MISSIONS = [...PROJECT_MISSIONS, FUTURE_MISSION];

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function formatScore(value) {
  return String(Math.max(0, Math.round(value))).padStart(6, '0');
}
