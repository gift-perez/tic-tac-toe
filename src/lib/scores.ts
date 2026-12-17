import { useSyncExternalStore } from "react";
import type { Player } from "./game";

export type Scores = Record<Player | "draws", number>;

const STORAGE_KEY = "tic-tac-toe-scores";
const ZERO: Scores = { fairy: 0, butterfly: 0, draws: 0 };

const listeners = new Set<() => void>();
let current: Scores | null = null;

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function load(): Scores {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (
      saved &&
      isCount(saved.fairy) &&
      isCount(saved.butterfly) &&
      isCount(saved.draws)
    ) {
      return saved;
    }
  } catch {
    // Storage is blocked or holds bad data, so start from zero.
  }
  return ZERO;
}

function getScores(): Scores {
  current ??= load();
  return current;
}

function setScores(next: Scores) {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Scores still work for this visit without storage.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useScores(): Scores {
  return useSyncExternalStore(subscribe, getScores, () => ZERO);
}

export function addScore(key: keyof Scores) {
  const scores = getScores();
  setScores({ ...scores, [key]: scores[key] + 1 });
}

export function resetScores() {
  setScores(ZERO);
}
