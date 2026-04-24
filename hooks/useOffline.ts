'use client';
import { useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { toast } from 'sonner';
export function useOffline() {
  const setOnlineStatus = useAppStore(s => s.setOnlineStatus);
  useEffect(() => {
    const onOnline = () => { setOnlineStatus(true); toast.success('Back online! All features available. ✅'); };
    const onOffline = () => { setOnlineStatus(false); toast.warning('You are offline. AI features limited. 📡'); };
    setOnlineStatus(navigator.onLine);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => { window.removeEventListener('online', onOnline); window.removeEventListener('offline', onOffline); };
  }, [setOnlineStatus]);
}
