import { create } from "zustand";

// "Ask before acting" (owner, 2026-12-26): one dialog at a time; confirmAction() resolves true or false.
export type ConfirmRequest = { title: string; body?: string; confirm: string };

type ConfirmState = {
  request: (ConfirmRequest & { resolve: (ok: boolean) => void }) | null;
  open: (r: ConfirmRequest) => Promise<boolean>;
  answer: (ok: boolean) => void;
};

export const useConfirmStore = create<ConfirmState>()((set, get) => ({
  request: null,
  open: (r) =>
    new Promise<boolean>((resolve) => {
      get().request?.resolve(false); // a newer question replaces an unanswered one
      set({ request: { ...r, resolve } });
    }),
  answer: (ok) => {
    get().request?.resolve(ok);
    set({ request: null });
  },
}));

export const confirmAction = (r: ConfirmRequest) => useConfirmStore.getState().open(r);
