import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ClassRoom, User } from '../types';
import { Plus, Users, LogOut, ArrowRight } from 'lucide-react';

interface ClassSelectionProps {
  user: User;
  classes: ClassRoom[];
  onJoinClass: (classId: string) => void;
  onCreateClass: (name: string, description: string) => void;
  onLogout: () => void;
}

export default function ClassSelection({ user, classes, onJoinClass, onCreateClass, onLogout }: ClassSelectionProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassDesc, setNewClassDesc] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newClassName && newClassDesc) {
      onCreateClass(newClassName, newClassDesc);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Salom, {user.name}!</h1>
            <p className="text-slate-500 mt-1">Sinf albomini ko'rish uchun sinfni tanlang yoki yangisini yarating</p>
          </div>
          <button onClick={onLogout} className="p-2 text-slate-500 hover:bg-slate-200 rounded-xl transition-colors" title="Chiqish">
            <LogOut size={24} />
          </button>
        </div>

        {isCreating ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-6">Yangi sinf yaratish</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Sinf nomi</label>
                <input type="text" value={newClassName} onChange={e => setNewClassName(e.target.value)} placeholder="Masalan: 11-A" className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Ta'rif</label>
                <input type="text" value={newClassDesc} onChange={e => setNewClassDesc(e.target.value)} placeholder="Masalan: 2024-yil bitiruvchilari" className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" required />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsCreating(false)} className="px-6 py-3 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl font-medium transition-colors">Bekor qilish</button>
                <button type="submit" className="px-6 py-3 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl font-medium transition-colors">Yaratish</button>
              </div>
            </form>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setIsCreating(true)} className="h-48 border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50 rounded-3xl flex flex-col items-center justify-center text-slate-500 hover:text-indigo-600 transition-colors">
              <Plus size={32} className="mb-2" />
              <span className="font-medium">Yangi sinf yaratish</span>
            </motion.button>

            {classes.map(c => (
              <motion.div key={c.id} whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-48">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Users size={20} /></div>
                    <h3 className="text-xl font-bold text-slate-900">{c.name}</h3>
                  </div>
                  <p className="text-slate-500 line-clamp-2">{c.description}</p>
                  <p className="text-sm text-slate-400 mt-2">{c.students.length} ta o'quvchi</p>
                </div>
                <button onClick={() => onJoinClass(c.id)} className="flex items-center text-indigo-600 font-medium hover:text-indigo-700">
                  Qo'shilish <ArrowRight size={16} className="ml-1" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
