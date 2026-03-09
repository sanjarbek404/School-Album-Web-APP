import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ClassRoom } from './types';
import { mockStudents } from './data';
import Login from './components/Login';
import Register from './components/Register';
import Album from './components/Album';
import ClassSelection from './components/ClassSelection';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'login' | 'register' | 'app'>('login');
  const [classes, setClasses] = useState<ClassRoom[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('sinf_albomi_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setView('app');
    }

    const storedClasses = localStorage.getItem('sinf_albomi_classes');
    if (storedClasses) {
      setClasses(JSON.parse(storedClasses));
    } else {
      const initialClass: ClassRoom = {
        id: 'mock-class-1',
        name: '11-"A" Sinf',
        description: 'Bitiruvchilar albomi',
        students: mockStudents,
        createdBy: 'admin'
      };
      setClasses([initialClass]);
      localStorage.setItem('sinf_albomi_classes', JSON.stringify([initialClass]));
    }
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('sinf_albomi_user', JSON.stringify(loggedInUser));
    setView('app');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('sinf_albomi_user');
    setView('login');
  };

  const handleJoinClass = (classId: string) => {
    if (!user) return;
    const updatedUser = { ...user, classId };
    setUser(updatedUser);
    localStorage.setItem('sinf_albomi_user', JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem('sinf_albomi_users') || '[]');
    const updatedUsers = users.map((u: any) => u.username === user.username ? { ...u, classId } : u);
    localStorage.setItem('sinf_albomi_users', JSON.stringify(updatedUsers));
  };

  const handleLeaveClass = () => {
    if (!user) return;
    const updatedUser = { ...user, classId: undefined };
    setUser(updatedUser);
    localStorage.setItem('sinf_albomi_user', JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem('sinf_albomi_users') || '[]');
    const updatedUsers = users.map((u: any) => u.username === user.username ? { ...u, classId: undefined } : u);
    localStorage.setItem('sinf_albomi_users', JSON.stringify(updatedUsers));
  };

  const handleCreateClass = (name: string, description: string) => {
    const newClass: ClassRoom = {
      id: Date.now().toString(),
      name,
      description,
      students: [],
      createdBy: user!.username
    };
    const updatedClasses = [...classes, newClass];
    setClasses(updatedClasses);
    localStorage.setItem('sinf_albomi_classes', JSON.stringify(updatedClasses));
    handleJoinClass(newClass.id);
  };

  const handleUpdateClass = (updatedClass: ClassRoom) => {
    const updatedClasses = classes.map(c => c.id === updatedClass.id ? updatedClass : c);
    setClasses(updatedClasses);
    localStorage.setItem('sinf_albomi_classes', JSON.stringify(updatedClasses));
  };

  const currentClass = user?.classId ? classes.find(c => c.id === user.classId) : null;

  return (
    <div className="min-h-screen font-sans bg-slate-50 selection:bg-indigo-500 selection:text-white">
      <AnimatePresence mode="wait">
        {view === 'login' && (
          <motion.div key="login" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="min-h-screen flex items-center justify-center p-4">
            <Login onLogin={handleLogin} onNavigateToRegister={() => setView('register')} />
          </motion.div>
        )}
        {view === 'register' && (
          <motion.div key="register" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="min-h-screen flex items-center justify-center p-4">
            <Register onRegister={handleLogin} onNavigateToLogin={() => setView('login')} />
          </motion.div>
        )}
        {view === 'app' && user && (
          <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {!currentClass ? (
              <ClassSelection 
                user={user} 
                classes={classes} 
                onJoinClass={handleJoinClass} 
                onCreateClass={handleCreateClass} 
                onLogout={handleLogout} 
              />
            ) : (
              <Album 
                user={user} 
                classRoom={currentClass} 
                onLogout={handleLogout} 
                onLeaveClass={handleLeaveClass}
                onUpdateClass={handleUpdateClass}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
