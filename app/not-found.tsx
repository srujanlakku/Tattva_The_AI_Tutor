import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] text-center p-6">
      <div className="text-8xl mb-6">📚</div>
      <h1 className="text-4xl font-poppins font-bold text-[#1E293B] mb-2">Page Not Found</h1>
      <p className="text-[#64748B] text-sm mb-6 max-w-sm">Oops! Looks like Tattva could not find this page. Let us go back to learning!</p>
      <Link href="/dashboard" className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-semibold text-sm hover:bg-[#6D28D9] transition-all">Back to Dashboard</Link>
    </div>
  );
}
