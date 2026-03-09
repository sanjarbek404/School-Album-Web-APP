import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Upload } from 'lucide-react';
import { Student } from '../types';

interface AddStudentModalProps {
  onClose: () => void;
  onAdd: (student: Student) => void;
}

export default function AddStudentModal({ onClose, onAdd }: AddStudentModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('');
  const [quote, setQuote] = useState('');
  const [hobbies, setHobbies] = useState('');
  const [telegram, setTelegram] = useState('');
  const [instagram, setInstagram] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: Student = {
      id: Date.now().toString(),
      firstName,
      lastName,
      role,
      quote,
      imageUrl: imageUrl || `https://picsum.photos/seed/${firstName}/600/800`,
      hobbies: hobbies.split(',').map(h => h.trim()).filter(h => h),
      socials: {
        telegram: telegram || undefined,
        instagram: instagram || undefined
      }
    };
    onAdd(newStudent);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }} className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden relative z-10 max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">Yangi o'quvchi qo'shish</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
        </div>
        <div className="p-6 overflow-y-auto">
          <form id="add-student-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col items-center mb-6">
              <div className="w-32 h-32 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden relative mb-2">
                {imageUrl ? (
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <Upload className="text-slate-400" size={32} />
                )}
                <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
              <p className="text-sm text-slate-500">Rasm yuklash uchun bosing</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Ism</label>
                <input type="text" required value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Familiya</label>
                <input type="text" required value={lastName} onChange={e => setLastName(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sinfdagi roli (masalan: A'lochi, Sportchi)</label>
              <input type="text" required value={role} onChange={e => setRole(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sevimli iqtibos</label>
              <textarea required value={quote} onChange={e => setQuote(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" rows={2} />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Qiziqishlar (vergul bilan ajrating)</label>
              <input type="text" value={hobbies} onChange={e => setHobbies(e.target.value)} placeholder="Kitob o'qish, Futbol, Dasturlash" className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telegram username</label>
                <input type="text" value={telegram} onChange={e => setTelegram(e.target.value)} placeholder="@username" className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Instagram username</label>
                <input type="text" value={instagram} onChange={e => setInstagram(e.target.value)} placeholder="@username" className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
          </form>
        </div>
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-6 py-2.5 text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl font-medium transition-colors">Bekor qilish</button>
          <button type="submit" form="add-student-form" className="px-6 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl font-medium transition-colors">Qo'shish</button>
        </div>
      </motion.div>
    </div>
  );
}
