import React from 'react';
import { Student, WeeklyGoal } from '../types';
import { SAMPLE_QUESTIONS } from '../data/mockData';
import { Sparkles, ArrowRight, Award, CheckCircle2, BookOpen, Flame, HelpCircle } from 'lucide-react';

interface StudentHomeProps {
  currentUser: Student;
  weeklyGoal: WeeklyGoal;
  onSelectQuestion: (questionText: string, subject: string) => void;
  onNavigate: (tab: string) => void;
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  currentUser,
  weeklyGoal,
  onSelectQuestion,
  onNavigate,
}) => {
  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Welcome Banner with Mascot Thinky */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-blue-500">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-amber-400 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2 bg-amber-400/90 text-blue-950 font-bold px-3 py-1 rounded-full text-xs shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> Chào mừng {currentUser.name}!
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              "Hỏi AI thông minh – Tự nghĩ trước khi xem đáp án"
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Thinky luôn sẵn sàng đồng hành cùng bạn từng bước khám phá lời giải. Tự tin suy luận, nhận hạt dẻ vàng và đổi những phần quà hấp dẫn nhé!
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('chat')}
                className="bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold px-5 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
              >
                Hỏi bài ngay với AI <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('journal')}
                className="bg-blue-800/90 hover:bg-blue-900 text-blue-100 font-medium px-4 py-2.5 rounded-xl border border-blue-500 transition text-sm flex items-center gap-2"
              >
                Xem Nhật ký tư duy
              </button>
            </div>
          </div>

          {/* Mascot Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-blue-950 flex items-center justify-center text-3xl font-black shadow-lg mb-3">
              🦉
            </div>
            <div className="font-bold text-amber-300 text-sm">Cú mèo Thinky</div>
            <p className="text-xs text-blue-100 mt-1 italic">
              "Chăm chỉ tự suy nghĩ mỗi ngày là bí quyết thành công đấy!"
            </p>
            <div className="mt-3 w-full bg-blue-950/40 rounded-xl p-2.5 flex items-center justify-around text-xs font-semibold">
              <span className="flex items-center gap-1 text-amber-300">
                🌰 {currentUser.chestnuts} Hạt dẻ
              </span>
              <span className="flex items-center gap-1 text-orange-300">
                <Flame className="w-4 h-4 fill-orange-400 text-orange-400" /> {currentUser.streakDays} ngày chuỗi
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Steps Overview Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-blue-950 text-center mb-6">
          3 Bước Học Tập Có Trách Nhiệm Cùng ThinkBridge
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50/60 rounded-2xl p-5 border border-blue-100 text-center relative">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-black flex items-center justify-center mx-auto mb-3 shadow-md">
              1
            </div>
            <h4 className="font-bold text-blue-950 text-base mb-1">Gửi câu hỏi bài tập</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Nhập đề bài hoặc tải ảnh bài tập Toán, Lý, Hóa, Văn, Anh cần hướng dẫn.
            </p>
          </div>

          <div className="bg-amber-50/60 rounded-2xl p-5 border border-amber-100 text-center relative">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-blue-950 font-black flex items-center justify-center mx-auto mb-3 shadow-md">
              2
            </div>
            <h4 className="font-bold text-blue-950 text-base mb-1">Tự thử với gợi ý Socratic</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              AI hướng dẫn từng bước nhỏ, khuyến khích bạn tự suy nghĩ và điền bước làm đầu tiên.
            </p>
          </div>

          <div className="bg-emerald-50/60 rounded-2xl p-5 border border-emerald-100 text-center relative">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-black flex items-center justify-center mx-auto mb-3 shadow-md">
              3
            </div>
            <h4 className="font-bold text-blue-950 text-base mb-1">Nhận thưởng Hạt dẻ</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Hoàn thành thử thách tư duy, nhận hạt dẻ đổi quà độc quyền và thăng hạng học tập.
            </p>
          </div>
        </div>
      </div>

      {/* Weekly Goal Widget & Quick Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Goal */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-blue-950 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Mục tiêu tuần này
              </h4>
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                +{weeklyGoal.rewardChestnuts} 🌰
              </span>
            </div>
            <p className="text-sm font-medium text-gray-800 mb-2">{weeklyGoal.title}</p>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Tiến độ</span>
              <span className="font-bold text-blue-950">{weeklyGoal.current} / {weeklyGoal.target} {weeklyGoal.unit}</span>
            </div>
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden mb-4">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (weeklyGoal.current / weeklyGoal.target) * 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 italic">
              "Cố gắng lên! Chỉ còn {weeklyGoal.target - weeklyGoal.current} lần tự thử nữa là hoàn thành mục tiêu tuần!"
            </p>
          </div>
          <button
            onClick={() => onNavigate('journal')}
            className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-blue-950 font-semibold py-2 rounded-xl text-xs transition"
          >
            Xem chi tiết Nhật ký tư duy
          </button>
        </div>

        {/* Quick Sample Questions */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-blue-950 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> Gợi ý câu hỏi mẫu để bắt đầu ngay
            </h4>
            <button
              onClick={() => onNavigate('chat')}
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"
            >
              Mở AI Chat <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SAMPLE_QUESTIONS.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onSelectQuestion(item.prompt, item.subject);
                  onNavigate('chat');
                }}
                className="p-4 rounded-2xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50/40 cursor-pointer transition flex flex-col justify-between group shadow-2xs"
              >
                <div>
                  <span className="inline-block bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2">
                    {item.subject}
                  </span>
                  <h5 className="font-bold text-blue-950 text-sm group-hover:text-blue-700 transition line-clamp-2">
                    {item.title}
                  </h5>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                  <span>Hỏi AI Socratic</span>
                  <span className="text-amber-600 font-semibold group-hover:translate-x-1 transition flex items-center gap-1">
                    Bắt đầu <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
