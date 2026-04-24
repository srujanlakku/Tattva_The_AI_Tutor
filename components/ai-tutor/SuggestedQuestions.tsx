'use client';
interface Props { onSelect: (question: string) => void; }
const suggestions = ['Explain Algebra basics', 'What is photosynthesis?', 'Help with English grammar', 'Solve a math problem', 'Create a study plan', 'Important exam topics', 'Explain the Mughal Empire', 'What are Indian rivers?'];
export default function SuggestedQuestions({ onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
      {suggestions.map((q) => (
        <button key={q} onClick={() => onSelect(q)}
          className="flex-shrink-0 border border-[#7C3AED] text-[#7C3AED] rounded-full px-3 py-1.5 text-xs hover:bg-[#EDE9FE] transition-all whitespace-nowrap font-medium">
          {q}
        </button>
      ))}
    </div>
  );
}
