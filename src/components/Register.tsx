import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, User as UserIcon, Lock, Type, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface RegisterProps {
  onRegister: (user: User) => void;
  onNavigateToLogin: () => void;
}

export default function Register({ onRegister, onNavigateToLogin }: RegisterProps) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !username || !password) {
      setError("Iltimos, barcha maydonlarni to'ldiring");
      return;
    }
    
    const users = JSON.parse(localStorage.getItem('sinf_albomi_users') || '[]');
    
    if (users.some((u: any) => u.username === username)) {
      setError('Bu foydalanuvchi nomi band');
      return;
    }
    
    const newUser = { name, username, password, classId: undefined };
    users.push(newUser);
    localStorage.setItem('sinf_albomi_users', JSON.stringify(users));
    
    onRegister({ username, name, classId: undefined });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
      <div className="p-8 sm:p-10">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center -rotate-3 shadow-inner">
            <UserPlus size={32} />
          </div>
        </div>
        
        <h2 className="text-3xl font-display font-bold text-center text-slate-900 mb-2">Ro'yxatdan o'tish</h2>
        <p className="text-center text-slate-500 mb-8">Sinf albomiga qo'shilish uchun profilingizni yarating</p>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-sm text-center"
          >
            {error}
          </motion.div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Ism va Familiya</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Type size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-slate-50 focus:bg-white"
                placeholder="Ali Valiyev"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Foydalanuvchi nomi</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <UserIcon size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-slate-50 focus:bg-white"
                placeholder="username"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Parol</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-slate-400" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-slate-50 focus:bg-white"
                placeholder="••••••••"
              />
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors mt-4"
          >
            Ro'yxatdan o'tish
            <ArrowRight size={18} className="ml-2" />
          </motion.button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-600">
            Allaqachon hisobingiz bormi?{' '}
            <button 
              onClick={onNavigateToLogin}
              className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
            >
              Kirish
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
