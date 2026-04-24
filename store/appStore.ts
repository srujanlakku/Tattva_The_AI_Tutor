'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockStudent, mockNotifications } from '@/lib/mockData';
import type { Student, ChatMessage, Subject, Notification } from '@/lib/types';

interface AppState {
  currentUser: Student; isOfflineMode: boolean; isOnline: boolean;
  notifications: Notification[]; unreadCount: number; chatHistory: ChatMessage[];
  currentSubject: Subject | null; sidebarOpen: boolean; isChatLoading: boolean;
  setOfflineMode: (s: boolean) => void; setOnlineStatus: (s: boolean) => void;
  addChatMessage: (m: ChatMessage) => void; clearChat: () => void;
  markAllNotificationsRead: () => void; setCurrentSubject: (s: Subject | null) => void;
  toggleSidebar: () => void; setChatLoading: (l: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: mockStudent, isOfflineMode: false, isOnline: true,
      notifications: mockNotifications, unreadCount: 3, chatHistory: [],
      currentSubject: null, sidebarOpen: true, isChatLoading: false,
      setOfflineMode: (s) => set({ isOfflineMode: s }),
      setOnlineStatus: (s) => set({ isOnline: s }),
      addChatMessage: (m) => set((state) => ({ chatHistory: [...state.chatHistory, m] })),
      clearChat: () => set({ chatHistory: [] }),
      markAllNotificationsRead: () => set((state) => ({ notifications: state.notifications.map(n => ({ ...n, read: true })), unreadCount: 0 })),
      setCurrentSubject: (s) => set({ currentSubject: s }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setChatLoading: (l) => set({ isChatLoading: l }),
    }),
    { name: 'tattva-store', partialize: (s) => ({ chatHistory: s.chatHistory, isOfflineMode: s.isOfflineMode }) }
  )
);
