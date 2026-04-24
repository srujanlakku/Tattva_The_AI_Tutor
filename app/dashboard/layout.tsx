'use client';
import { useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { useOffline } from '@/hooks/useOffline';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import BottomNav from '@/components/layout/BottomNav';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  useOffline();
  const { isOfflineMode, isOnline } = useAppStore();
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar />
        {(!isOnline || isOfflineMode) && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-2 text-sm text-amber-700 flex items-center gap-2">
            <span>📡</span>
            <span>{!isOnline ? 'No internet connection — AI features disabled.' : 'Offline Mode active — AI features disabled.'}</span>
            {isOnline && isOfflineMode && <button onClick={() => useAppStore.getState().setOfflineMode(false)} className="ml-auto text-xs underline">Go Online</button>}
          </div>
        )}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <AnimatePresence mode="wait">
            <motion.div key={pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }} className="h-full">
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
