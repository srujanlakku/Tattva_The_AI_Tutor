import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string { return twMerge(clsx(inputs)); }
export function getGreeting(name: string): string { const h = new Date().getHours(); if (h >= 5 && h < 12) return `Good Morning, ${name}! 👋`; if (h >= 12 && h < 17) return `Good Afternoon, ${name}! 👋`; if (h >= 17 && h < 21) return `Good Evening, ${name}! 👋`; return `Welcome back, ${name}! 👋`; }
export function getProgressColor(p: number): string { if (p >= 70) return '#10B981'; if (p >= 40) return '#F59E0B'; return '#EF4444'; }
export function getProgressBg(p: number): string { if (p >= 70) return '#D1FAE5'; if (p >= 40) return '#FEF3C7'; return '#FEE2E2'; }
export function getLevelColor(level: string): string { if (level === 'Advanced') return 'text-green-700 bg-green-100'; if (level === 'Intermediate') return 'text-orange-700 bg-orange-100'; return 'text-blue-700 bg-blue-100'; }
export function getDifficultyColor(d: string): string { if (d === 'Easy') return 'text-green-700 bg-green-100'; if (d === 'Medium') return 'text-orange-700 bg-orange-100'; return 'text-red-700 bg-red-100'; }
export function getStatusColor(s: string): string { if (s === 'graded') return 'text-green-700 bg-green-100'; if (s === 'submitted') return 'text-blue-700 bg-blue-100'; return 'text-orange-700 bg-orange-100'; }
export function generateId(): string { return Math.random().toString(36).substring(2, 9); }
export function calculatePercentage(completed: number, total: number): number { if (total === 0) return 0; return Math.round((completed / total) * 100); }
export function formatTime(date: Date): string { return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(date); }
