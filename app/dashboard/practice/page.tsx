'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import { mockPracticeQuestions } from '@/lib/mockData';

export default function PracticePage() {
  const [subject, setSubject] = useState('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState<number | null>(null);

  const subjects = ['All', ...Array.from(new Set(mockPracticeQuestions.map(q => q.subject)))];
  const filtered = subject === 'All' ? mockPracticeQuestions : mockPracticeQuestions.filter(q => q.subject === subject);

  const handleAnswer = (qId: string, idx: number) => {
    if (revealed[qId]) return;
    setAnswers(prev => ({ ...prev, [qId]: idx }));
  };

  const handleReveal = (qId: string) => setRevealed(prev => ({ ...prev, [qId]: true }));

  const handleCheckScore = () => {
    const correct = filtered.filter(q => answers[q.id] === q.correctAnswer).length;
    setScore(correct);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">Practice Questions</h1>
        {Object.keys(answers).length > 0 && (
          <button onClick={handleCheckScore} className="px-4 py-2 bg-[#7C3AED] text-white rounded-xl text-sm font-semibold hover:bg-[#6D28D9] transition-all">
            Check Score
          </button>
        )}
      </div>

      {score !== null && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white rounded-2xl p-4 mb-6 text-center">
          <p className="text-3xl font-poppins font-bold">{score}/{filtered.length}</p>
          <p className="text-sm opacity-90 mt-1">
            {score === filtered.length ? '🎉 Perfect Score! Amazing!' : score >= filtered.length * 0.7 ? '👏 Great job! Keep it up!' : '💪 Keep practicing, you can do it!'}
          </p>
        </motion.div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        {subjects.map(s => (
          <button key={s} onClick={() => setSubject(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${subject === s ? 'bg-[#7C3AED] text-white' : 'bg-white border border-gray-200 text-[#64748B] hover:border-[#7C3AED]'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((q, i) => (
          <motion.div key={q.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-start justify-between gap-2 mb-4">
              <p className="font-medium text-[#1E293B] text-sm flex-1">Q{i + 1}. {q.question}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${q.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : q.difficulty === 'Medium' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>{q.difficulty}</span>
            </div>
            <div className="space-y-2">
              {q.options.map((opt, idx) => {
                const isSelected = answers[q.id] === idx;
                const isCorrect = idx === q.correctAnswer;
                const isRevealed = revealed[q.id];
                let cls = 'border border-gray-200 text-[#1E293B] hover:border-[#7C3AED]';
                if (isRevealed && isCorrect) cls = 'border-green-500 bg-green-50 text-green-700';
                else if (isRevealed && isSelected && !isCorrect) cls = 'border-red-500 bg-red-50 text-red-700';
                else if (isSelected) cls = 'border-[#7C3AED] bg-[#EDE9FE] text-[#7C3AED]';
                return (
                  <button key={idx} onClick={() => handleAnswer(q.id, idx)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all flex items-center justify-between ${cls}`}>
                    <span>{String.fromCharCode(65 + idx)}. {opt}</span>
                    {isRevealed && isCorrect && <CheckCircle2 size={16} className="text-green-600" />}
                    {isRevealed && isSelected && !isCorrect && <XCircle size={16} className="text-red-600" />}
                  </button>
                );
              })}
            </div>
            {answers[q.id] !== undefined && !revealed[q.id] && (
              <button onClick={() => handleReveal(q.id)} className="mt-3 text-xs text-[#7C3AED] hover:underline flex items-center gap-1">Check Answer <ChevronRight size={12} /></button>
            )}
            {revealed[q.id] && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="mt-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-xs font-semibold text-blue-700 mb-1">💡 Explanation:</p>
                <p className="text-xs text-blue-600">{q.explanation}</p>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
