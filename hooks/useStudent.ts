'use client';
import { useAppStore } from '@/store/appStore';
export function useStudent() {
  const currentUser = useAppStore(s => s.currentUser);
  return { student: currentUser };
}
