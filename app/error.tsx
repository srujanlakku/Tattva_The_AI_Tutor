'use client';
import { useEffect } from 'react';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] text-center p-6">
      <div className="text-8xl mb-6">😕</div>
      <h1 className="text-2xl font-poppins font-bold text-[#1E293B] mb-2">Something went wrong!</h1>
      <p className="text-[#64748B] text-sm mb-6 max-w-sm">{error.message || 'An unexpected error occurred. Please try again.'}</p>
      <button onClick={reset} className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-semibold text-sm hover:bg-[#6D28D9] transition-all">Try Again</button>
    </div>
  );
}
