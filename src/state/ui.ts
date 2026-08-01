'use client';

import { create } from 'zustand';
import type { EraId } from '@/content/journey';

interface UIState {
  ready: boolean;
  entered: boolean;
  era: EraId;
  year: number;
  /** slug of the open project, or null */
  openProject: string | null;
  hovered: string | null;
  shortVersion: boolean;
  muted: boolean;
  /** avatar idle stage 0..4 — surfaced so the UI can react */
  idleStage: number;

  setReady: (v: boolean) => void;
  enter: () => void;
  setEra: (e: EraId) => void;
  setYear: (y: number) => void;
  open: (slug: string | null) => void;
  hover: (slug: string | null) => void;
  toggleShort: () => void;
  toggleMute: () => void;
  setIdleStage: (n: number) => void;
}

export const useUI = create<UIState>((set) => ({
  ready: false,
  entered: false,
  era: 'hello',
  year: 2018,
  openProject: null,
  hovered: null,
  shortVersion: false,
  muted: true,
  idleStage: 0,

  setReady: (v) => set({ ready: v }),
  enter: () => set({ entered: true }),
  setEra: (e) => set((s) => (s.era === e ? s : { era: e })),
  setYear: (y) => set((s) => (s.year === y ? s : { year: y })),
  open: (slug) => set({ openProject: slug }),
  hover: (slug) => set((s) => (s.hovered === slug ? s : { hovered: slug })),
  toggleShort: () => set((s) => ({ shortVersion: !s.shortVersion })),
  toggleMute: () => set((s) => ({ muted: !s.muted })),
  setIdleStage: (n) => set((s) => (s.idleStage === n ? s : { idleStage: n })),
}));
