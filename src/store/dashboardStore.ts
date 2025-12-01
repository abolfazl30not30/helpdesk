import { create } from 'zustand';

interface DashboardState {
  isSidebarOpen: boolean;
  selectedAgentId: string | null;
  isChatSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  openAgentModal: (agentId: string) => void;
  closeAgentModal: () => void;
  toggleChatSidebar: () => void;
  closeChatSidebar: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  isSidebarOpen: false,
  selectedAgentId: null,
  isChatSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  closeSidebar: () => set({ isSidebarOpen: false }),
  openAgentModal: (agentId: string) => set({ selectedAgentId: agentId }),
  closeAgentModal: () => set({ selectedAgentId: null }),
  toggleChatSidebar: () => set((state) => ({ isChatSidebarOpen: !state.isChatSidebarOpen })),
  closeChatSidebar: () => set({ isChatSidebarOpen: false }),
}));
