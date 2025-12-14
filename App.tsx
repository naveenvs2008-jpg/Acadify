import React, { useState, useEffect } from 'react';
import { Assignment, AttendanceRecord } from './types';
import { AssignmentSection } from './components/AssignmentSection';
import { AttendanceCard } from './components/AttendanceCard';
import { AIChat } from './components/AIChat';
import { LayoutDashboard, BookOpen, User, Settings, Bell } from 'lucide-react';

const App: React.FC = () => {
  // Intro State
  const [showIntro, setShowIntro] = useState(true);

  // Mock Data
  const [assignments, setAssignments] = useState<Assignment[]>([
    { id: '1', title: 'Calculus III Problem Set', course: 'Math 201', dueDate: 'Today, 11:59 PM', status: 'pending', progress: 45 },
    { id: '2', title: 'Physics Lab Report', course: 'Phys 101', dueDate: 'Tomorrow', status: 'completed', progress: 100 },
    { id: '3', title: 'History Essay Draft', course: 'Hist 305', dueDate: 'Friday', status: 'pending', progress: 10 },
    { id: '4', title: 'Data Structures Project', course: 'CS 202', dueDate: 'Next Week', status: 'pending', progress: 0 },
  ]);

  // Mock Attendance Data (Calculate Weighted Average for realism)
  const attendanceRecords: AttendanceRecord[] = [
    { course: 'Math 201', attended: 20, total: 24 }, // 83%
    { course: 'Phys 101', attended: 12, total: 20 }, // 60%
    { course: 'CS 202', attended: 28, total: 30 },   // 93%
    { course: 'Hist 305', attended: 15, total: 20 }, // 75%
  ];

  const overallAttendance = Math.round(
    (attendanceRecords.reduce((acc, curr) => acc + curr.attended, 0) / 
    attendanceRecords.reduce((acc, curr) => acc + curr.total, 0)) * 100
  );

  useEffect(() => {
    // Ambient intro transition
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const toggleAssignmentStatus = (id: string) => {
    setAssignments(prev => prev.map(a => 
      a.id === id ? { ...a, status: a.status === 'completed' ? 'pending' : 'completed', progress: a.status === 'completed' ? 0 : 100 } : a
    ));
  };

  return (
    <div className="min-h-screen text-slate-200 relative selection:bg-indigo-500/30">
      {/* Ambient Background Container */}
      <div className="ambient-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Intro Overlay */}
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-3xl transition-opacity duration-1000 pointer-events-none ${
          showIntro ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="text-center">
          <h1 className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4 tracking-tight animate-pulse">
            Acadify
          </h1>
          <p className="text-slate-400 text-lg">Master your academic journey</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-1000 ${showIntro ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-40 bg-slate-900/50 backdrop-blur-md border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white">
                  A
                </div>
                <span className="font-bold text-xl tracking-tight text-white">Acadify</span>
              </div>
              
              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                <a href="#" className="text-white hover:text-indigo-400 transition-colors flex items-center gap-2">
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </a>
                <a href="#" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Courses
                </a>
                <a href="#" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" /> Profile
                </a>
              </div>

              <div className="flex items-center gap-4">
                <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 overflow-hidden">
                  <img src="https://picsum.photos/100/100" alt="Profile" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Dashboard Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Alex</h1>
            <p className="text-slate-400">Here's what's happening in your academic life today.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column (Assignments & Main Content) */}
            <div className="lg:col-span-2 space-y-8">
              <AssignmentSection 
                assignments={assignments} 
                onToggleStatus={toggleAssignmentStatus}
              />
              
              {/* Quick Stats Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-2xl border border-slate-700">
                  <h4 className="text-slate-400 text-sm mb-2">GPA Trend</h4>
                  <div className="text-3xl font-bold text-white">3.8</div>
                  <div className="text-emerald-400 text-xs mt-1 flex items-center gap-1">
                    ↑ 0.2 from last semester
                  </div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-2xl border border-slate-700">
                  <h4 className="text-slate-400 text-sm mb-2">Study Hours</h4>
                  <div className="text-3xl font-bold text-white">24h</div>
                  <div className="text-slate-500 text-xs mt-1">
                    This week
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Attendance & AI) */}
            <div className="space-y-8">
              <AttendanceCard percentage={overallAttendance} />
              
              <div className="h-[300px]">
                <AIChat />
              </div>

              {/* Course Detail Mini-List */}
              <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700">
                <h3 className="font-semibold text-white mb-4">Course Breakdown</h3>
                <div className="space-y-3">
                  {attendanceRecords.map((record, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-slate-300">{record.course}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              (record.attended / record.total) < 0.75 ? 'bg-red-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${(record.attended / record.total) * 100}%` }}
                          />
                        </div>
                        <span className={`font-mono w-8 text-right ${
                          (record.attended / record.total) < 0.75 ? 'text-red-400' : 'text-slate-400'
                        }`}>
                          {Math.round((record.attended / record.total) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
