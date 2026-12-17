import { MISSIONS } from './data.js';

const STORE_KEY = 'nf-arcade-v1';

function loadSave() {
  const fallback = { unlocked: [], highScore: 0, muted: false };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return fallback;
    const data = JSON.parse(raw);
    return {
      unlocked: Array.isArray(data.unlocked) ? data.unlocked.filter((n) => Number.isInteger(n)) : [],
      highScore: Number.isFinite(data.highScore) ? Math.max(0, data.highScore) : 0,
      muted: !!data.muted
    };
  } catch (error) {
    return fallback;
  }
}

export const save = loadSave();

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(save));
  } catch (error) {
    // stockage indisponible : la partie reste jouable
  }
}

export function isUnlocked(idx) {
  return save.unlocked.includes(idx);
}

export function unlockedCount() {
  return MISSIONS.filter((mission) => isUnlocked(mission.idx)).length;
}

export function nextMission() {
  return MISSIONS.find((mission) => !isUnlocked(mission.idx)) || null;
}

export function missionTitle(mission) {
  if (mission.future) return isUnlocked(mission.idx) ? 'Prochain projet' : '???';
  return mission.title;
}

export function unlockMission(idx) {
  if (isUnlocked(idx)) {
    return false;
  }
  save.unlocked = Array.from(new Set([...save.unlocked, idx])).sort((a, b) => a - b);
  persist();
  return true;
}

export function recordHighScore(score) {
  if (score <= save.highScore) {
    return false;
  }
  save.highScore = score;
  persist();
  return true;
}

export function toggleMuted() {
  save.muted = !save.muted;
  persist();
  return save.muted;
}

export function resetProgress() {
  save.unlocked = [];
  save.highScore = 0;
  persist();
}
