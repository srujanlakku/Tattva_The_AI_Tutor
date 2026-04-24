'use client';
export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-8 rounded-full bg-[#EDE9FE] flex items-center justify-center text-sm flex-shrink-0">🤖</div>
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        <div className="w-2 h-2 bg-[#7C3AED] rounded-full dot-1" />
        <div className="w-2 h-2 bg-[#7C3AED] rounded-full dot-2" />
        <div className="w-2 h-2 bg-[#7C3AED] rounded-full dot-3" />
      </div>
    </div>
  );
}
