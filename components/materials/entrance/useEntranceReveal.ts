'use client';

import { useSyncExternalStore } from 'react';

export const ENTRANCE_REVEAL_EVENT = 'entrance:reveal';
export const ENTRANCE_REVEAL_MS = 1350;

function subscribe(onChange: () => void) {
  window.addEventListener(ENTRANCE_REVEAL_EVENT, onChange);
  return () => window.removeEventListener(ENTRANCE_REVEAL_EVENT, onChange);
}

function getSnapshot() {
  const root = document.documentElement;
  return !root.dataset.entrance || Boolean(root.dataset.entranceReveal);
}

/** True once the entrance curtain starts opening, or immediately when no entrance is playing. */
export function useEntranceReveal() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
