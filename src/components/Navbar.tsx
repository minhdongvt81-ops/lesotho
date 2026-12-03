import React from 'react';
import { Role, Student } from '../types';
import { Sparkles, Award, Gift, BookOpen, Users, LogOut, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  currentUser: Student;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenRoleModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  setCurrentRole,
  currentUser,
  activeTab,
  setActiveTab,
  onOpenRoleModal,
}) => {
  return (
    <header className="bg-blue-700 text-white shadow-md sticky top-0 z-40">
      {/* Top Banner Slogan */}
      <div className="bg-blue-800 px-4 py-1.5 text-xs sm:text-sm font-medium text-blue-100 flex items-center justify-between border-b border-blue-600/50">
        <div className="flex items-center gap-2 mx-auto sm:mx-0 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="bg-amber-400 text-blue-950 font-bold px-2 py-0.5 rounded-full text-[11px] shadow-sm">
            ThinkBridge
          </span>
          <span className="italic tracking-wide">
            "Hỏi AI thông minh – Tự nghĩ trước khi xem đáp án"
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1 bg-blue-900/80 px-2 py-0.5 rounded text-amber-300 font-semibold">
            🌰 {currentUser.chestnuts} Hạt dẻ
          </span>
          <button
            onClick={onOpenRoleModal}
            className="bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold px-3 py-1 rounded-md transition text-xs shadow"
          >
            Đổi vai demo ({currentRole === 'student' ? 'Học sinh' : 'Giáo viên'})
          </button>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg text-blue-950 font-black text-xl">
              TB
            </div>
            <div>
              <h1 className="font-bold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1">
                ThinkBridge <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              </h1>
              <p className="text-[11px] text-blue-200 hidden sm:block">Gia sư AI định hướng tư duy</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {currentRole === 'student' ? (
              <>
                <button
                  onClick={() => setActiveTab('home')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab === 'home' ? 'bg-blue-800 text-amber-300 shadow-inner' : 'text-blue-100 hover:bg-blue-600'
                  }`}
                >
                  <BookOpen className="w-4 h-4" /> Tổng quan
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab === 'chat' ? 'bg-blue-800 text-amber-300 shadow-inner' : 'text-blue-100 hover:bg-blue-600'
                  }`}
                >
                  <Sparkles className="w-4 h-4" /> AI Gợi ý bài tập
                </button>
                <button
                  onClick={() => setActiveTab('journal')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab === 'journal' ? 'bg-blue-800 text-amber-300 shadow-inner' : 'text-blue-100 hover:bg-blue-600'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" /> Nhật ký tư duy
                </button>
                <button
                  onClick={() => setActiveTab('leaderboard')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab === 'leaderboard' ? 'bg-blue-800 text-amber-300 shadow-inner' : 'text-blue-100 hover:bg-blue-600'
                  }`}
                >
                  <Award className="w-4 h-4" /> Xếp hạng & Đổi quà
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('teacher_dashboard')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab === 'teacher_dashboard' ? 'bg-blue-800 text-amber-300 shadow-inner' : 'text-blue-100 hover:bg-blue-600'
                  }`}
                >
                  <Users className="w-4 h-4" /> Bảng điều khiển lớp học
                </button>
              </>
            )}
          </nav>

          {/* User Profile & Role Switch */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-blue-800/80 px-3 py-1.5 rounded-full border border-blue-600">
              <img
                src={currentRole === 'student' ? currentUser.avatar : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt="Avatar"
                className="w-7 h-7 rounded-full object-cover border-2 border-amber-400"
              />
              <div className="text-left hidden lg:block">
                <div className="text-xs font-bold text-white leading-tight">
                  {currentRole === 'student' ? currentUser.name : 'Thầy Minh Quân'}
                </div>
                <div className="text-[10px] text-amber-300 leading-tight">
                  {currentRole === 'student' ? `Học sinh (${currentUser.rank})` : 'Giáo viên Toán'}
                </div>
              </div>
            </div>

            <button
              onClick={onOpenRoleModal}
              className="md:hidden bg-amber-500 text-blue-950 font-bold px-2.5 py-1.5 rounded-lg text-xs"
            >
              Đổi vai
            </button>
          </div>
        </div>
      </div>

      {/* Mobile SubNav */}
      <div className="md:hidden bg-blue-800 px-2 py-2 flex justify-around border-t border-blue-600">
        {currentRole === 'student' ? (
          <>
            <button
              onClick={() => setActiveTab('home')}
              className={`px-2 py-1 rounded text-xs font-medium ${activeTab === 'home' ? 'bg-blue-900 text-amber-300 font-bold' : 'text-blue-100'}`}
            >
              Tổng quan
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-2 py-1 rounded text-xs font-medium ${activeTab === 'chat' ? 'bg-blue-900 text-amber-300 font-bold' : 'text-blue-100'}`}
            >
              AI Hỏi bài
            </button>
            <button
              onClick={() => setActiveTab('journal')}
              className={`px-2 py-1 rounded text-xs font-medium ${activeTab === 'journal' ? 'bg-blue-900 text-amber-300 font-bold' : 'text-blue-100'}`}
            >
              Nhật ký
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`px-2 py-1 rounded text-xs font-medium ${activeTab === 'leaderboard' ? 'bg-blue-900 text-amber-300 font-bold' : 'text-blue-100'}`}
            >
              Xếp hạng & Quà
            </button>
          </>
        ) : (
          <button
            onClick={() => setActiveTab('teacher_dashboard')}
            className="px-2 py-1 rounded text-xs font-medium bg-blue-900 text-amber-300 font-bold"
          >
            Bảng điều khiển giáo viên
          </button>
        )}
      </div>
    </header>
  );
};
