'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Tag } from 'lucide-react';
import { mockNotes } from '@/lib/mockData';
import type { Note } from '@/lib/types';

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [showModal, setShowModal] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', subject: 'Mathematics', content: '' });

  const subjectColors: Record<string, string> = { Mathematics: '#10B981', Science: '#7C3AED', English: '#F59E0B', History: '#EF4444', Geography: '#3B82F6', 'Computer Science': '#8B5CF6' };

  const handleSave = () => {
    if (!newNote.title.trim() || !newNote.content.trim()) return;
    const note: Note = { id: `note${Date.now()}`, title: newNote.title, subject: newNote.subject, subjectColor: subjectColors[newNote.subject] || '#7C3AED', content: newNote.content, createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), updatedAt: new Date().toLocaleDateString('en-IN'), tags: [newNote.subject.toLowerCase()] };
    setNotes(prev => [note, ...prev]);
    setNewNote({ title: '', subject: 'Mathematics', content: '' });
    setShowModal(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">My Notes</h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-[#7C3AED] text-white rounded-xl text-sm font-semibold hover:bg-[#6D28D9] transition-all">
          <Plus size={16} />New Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note, i) => (
          <motion.div key={note.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all cursor-pointer" style={{ borderTop: `4px solid ${note.subjectColor}` }}>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-[#1E293B] text-sm">{note.title}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: note.subjectColor + '20', color: note.subjectColor }}>{note.subject}</span>
              </div>
              <p className="text-xs text-[#64748B] line-clamp-3 leading-relaxed">{note.content}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex gap-1 flex-wrap">
                  {note.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="flex items-center gap-0.5 text-[10px] bg-gray-100 text-[#64748B] px-2 py-0.5 rounded-full"><Tag size={8} />{tag}</span>
                  ))}
                </div>
                <span className="text-[10px] text-[#64748B]">{note.createdAt}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-poppins font-bold text-[#1E293B]">New Note</h2>
                <button onClick={() => setShowModal(false)} className="p-1 rounded-lg hover:bg-gray-100 transition-all"><X size={18} /></button>
              </div>
              <div className="space-y-4">
                <input value={newNote.title} onChange={e => setNewNote(p => ({ ...p, title: e.target.value }))} placeholder="Note title..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]" />
                <select value={newNote.subject} onChange={e => setNewNote(p => ({ ...p, subject: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]">
                  {Object.keys(subjectColors).map(s => <option key={s}>{s}</option>)}
                </select>
                <textarea value={newNote.content} onChange={e => setNewNote(p => ({ ...p, content: e.target.value }))} placeholder="Write your notes here..." rows={6} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] resize-none" />
                <div className="flex gap-3">
                  <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all">Cancel</button>
                  <button onClick={handleSave} className="flex-1 py-2.5 bg-[#7C3AED] text-white rounded-xl text-sm font-semibold hover:bg-[#6D28D9] transition-all">Save Note</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
