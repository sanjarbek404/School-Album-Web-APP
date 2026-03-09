import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, Search, BookOpen, GraduationCap, X, Instagram, Send, Plus, ArrowLeft } from 'lucide-react';
import { User, Student, ClassRoom } from '../types';
import AddStudentModal from './AddStudentModal';

interface AlbumProps {
  user: User;
  classRoom: ClassRoom;
  onLogout: () => void;
  onLeaveClass: () => void;
  onUpdateClass: (updatedClass: ClassRoom) => void;
}

export default function Album({ user, classRoom, onLogout, onLeaveClass, onUpdateClass }: AlbumProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isAddingStudent, setIsAddingStudent] = useState(false);

  const filteredStudents = classRoom.students.filter(student => 
    `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStudent = (student: Student) => {
    const updatedClass = {
      ...classRoom,
      students: [...classRoom.students, student]
    };
    onUpdateClass(updatedClass);
    setIsAddingStudent(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center gap-4">
              <button onClick={onLeaveClass} className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-colors" title="Sinflar ro'yxatiga qaytish">
                <ArrowLeft size={20} />
              </button>
              <div className="flex-shrink-0 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-md">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-display font-bold text-slate-900 leading-tight">{classRoom.name}</h1>
                  <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">{classRoom.description}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500">@{user.username}</p>
              </div>
              <button
                onClick={onLogout}
                className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-red-600 transition-colors"
                title="Chiqish"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4"
            >
              Sinfdoshlar
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 max-w-2xl"
            >
              Maktab davridagi eng yaxshi xotiralar va do'stlarimiz haqida ma'lumotlar.
            </motion.p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative w-full sm:w-64"
            >
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white shadow-sm transition-all"
              />
            </motion.div>
            
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setIsAddingStudent(true)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 shadow-sm transition-colors font-medium whitespace-nowrap"
            >
              <Plus size={20} />
              Qo'shish
            </motion.button>
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredStudents.map((student, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-10" />
                  <img 
                    src={student.imageUrl} 
                    alt={`${student.firstName} ${student.lastName}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium mb-3 border border-white/30">
                      {student.role}
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white leading-tight">
                      {student.firstName} <br/> {student.lastName}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-xl font-medium text-slate-900 mb-2">Hech kim topilmadi</h3>
            <p className="text-slate-500">Hali o'quvchilar qo'shilmagan yoki qidiruv bo'yicha topilmadi.</p>
          </div>
        )}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {isAddingStudent && (
          <AddStudentModal 
            onClose={() => setIsAddingStudent(false)} 
            onAdd={handleAddStudent} 
          />
        )}
        
        {selectedStudent && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStudent(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none"
            >
              <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden pointer-events-auto flex flex-col md:flex-row max-h-[90vh]">
                <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                  <img 
                    src={selectedStudent.imageUrl} 
                    alt={selectedStudent.firstName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button 
                    onClick={() => setSelectedStudent(null)}
                    className="absolute top-4 left-4 md:hidden w-10 h-10 bg-black/20 backdrop-blur-md text-white rounded-full flex items-center justify-center z-10"
                  >
                    <X size={20} />
                  </button>
                </div>
                
                <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto relative">
                  <button 
                    onClick={() => setSelectedStudent(null)}
                    className="absolute top-6 right-6 hidden md:flex w-10 h-10 bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 rounded-full items-center justify-center transition-colors"
                  >
                    <X size={20} />
                  </button>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium mb-6">
                    <GraduationCap size={16} />
                    {selectedStudent.role}
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-2">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </h2>
                  
                  <div className="w-12 h-1 bg-indigo-600 rounded-full mb-8"></div>
                  
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Sevimli iqtibos</h4>
                      <p className="text-xl font-serif italic text-slate-700 border-l-4 border-indigo-200 pl-4 py-1">
                        "{selectedStudent.quote}"
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Qiziqishlari</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedStudent.hobbies.map(hobby => (
                          <span key={hobby} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">
                            {hobby}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Ijtimoiy tarmoqlar</h4>
                      <div className="flex gap-4">
                        {selectedStudent.socials.telegram && (
                          <a href={`https://t.me/${selectedStudent.socials.telegram.replace('@', '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2.5 bg-[#0088cc]/10 text-[#0088cc] hover:bg-[#0088cc]/20 rounded-xl font-medium transition-colors">
                            <Send size={18} />
                            {selectedStudent.socials.telegram}
                          </a>
                        )}
                        {selectedStudent.socials.instagram && (
                          <a href={`https://instagram.com/${selectedStudent.socials.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2.5 bg-[#E1306C]/10 text-[#E1306C] hover:bg-[#E1306C]/20 rounded-xl font-medium transition-colors">
                            <Instagram size={18} />
                            {selectedStudent.socials.instagram}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
