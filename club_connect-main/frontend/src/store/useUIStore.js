import { create } from "zustand";

/**
 * Client-only UI state (PRD Section 1.4B): modals, scanner status, sidebar
 * collapse, wizard step. Nothing here is ever fetched from a server, so it
 * stays out of React Query entirely.
 */
export const useUIStore = create((set) => ({
  isSidebarCollapsed: false,
  activeModal: null, // 'eventDetails' | 'qrScanner' | 'certificatePreview' | null
  scannerStatus: "idle", // 'idle' | 'scanning' | 'success' | 'error'
  eventFormStep: 0,

  toggleSidebar: () => set((s) => ({ isSidebarCollapsed: !s.isSidebarCollapsed })),
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
  setScannerStatus: (status) => set({ scannerStatus: status }),
  setEventFormStep: (step) => set({ eventFormStep: step }),
}));
