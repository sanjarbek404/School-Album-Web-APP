import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, User as UserIcon, Lock, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigateToRegister: () => void;
}

export default function Login({ onLogin, onNavigateToRegister }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Iltimos, barcha maydonlarni to'ldiring");
      return;
    }
    
    const users = JSON.parse(localStorage.getItem('sinf_albomi_users') || '[]');
    const user = users.find((u: any) => u.username === username && u.password === password);
    
    if (user) {
      onLogin({ username: user.username, name: user.name, classId: user.classId });
    } else {
      setError("Foydalanuvchi nomi yoki parol noto'g'ri. Iltimos ro'yxatdan o'ting.");
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
      <div className="p-8 sm:p-10">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center rotate-3 shadow-inner">
            <LogIn size={32} />
          </div>
        </div>
        
        <h2 className="text-3xl font-display font-bold text-center text-slate-900 mb-2">Xush kelibsiz!</h2>
        <p className="text-center text-slate-500 mb-8">Sinf albomiga kirish uchun ma'lumotlaringizni kiriting</p>
        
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
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Foydalanuvchi nomi</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <UserIcon size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-slate-50 focus:bg-white"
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
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-slate-50 focus:bg-white"
                placeholder="••••••••"
              />
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors mt-4"
          >
            Kirish
            <ArrowRight size={18} className="ml-2" />
          </motion.button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-600">
            Hisobingiz yo'qmi?{' '}
            <button 
              onClick={onNavigateToRegister}
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              Ro'yxatdan o'tish
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
