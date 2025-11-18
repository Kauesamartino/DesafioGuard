"use client";
import { create } from "zustand";

interface ViewState {
  unlocked: boolean;
  unlock: () => void;
  lock: () => void;
}

export const useViewStore = create<ViewState>((set) => ({
  unlocked: false,
  unlock: () => set({ unlocked: true }),
  lock: () => set({ unlocked: false })
}));
