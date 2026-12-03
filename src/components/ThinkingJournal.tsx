import React from 'react';
import { Student, WeeklyGoal } from '../types';
import { CheckCircle2, Award, TrendingUp, Sparkles, BookOpen, Heart, Flame } from 'lucide-react';

interface ThinkingJournalProps {
  currentUser: Student;
  weeklyGoal: WeeklyGoal;
}

export const ThinkingJournal: React.FC<ThinkingJournalProps> = ({ currentUser, weeklyGoal }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-4 bottom-0 opacity-10 text-9xl pointer-events-none">📖</div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-blue-950 font-bold px-3 py-1 rounded-full text-xs mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> Nhật ký tư duy tuần này
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
            Hành trình rèn luyện tư duy độc lập của {currentUser.name}
          </h2>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl">
            "Mỗi bước tự suy nghĩ trước khi xem đáp án là một lần não bộ của bạn mạnh mẽ hơn. ThinkBridge luôn ghi nhận và chúc mừng mọi nỗ lực nhỏ của bạn!"
          </p>
        </div>
      </div>

      {/* 3 Weekly Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                Tỷ lệ tự thử
              </span>
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl sm:text-4xl font-black text-blue-950 mb-1">
              {currentUser.selfTrialRate}%
            </div>
            <p className="text-xs text-gray-500">
              Tỷ lệ tự viết bước làm trước khi mở lời giải. Tuyệt vời!
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <span>↑ Tăng 5% so với tuần trước</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold bg-amber-50 text-amber-800 px-3 py-1 rounded-full">
                Tỷ lệ chủ động
              </span>
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl sm:text-4xl font-black text-blue-950 mb-1">
              {currentUser.proactiveRate}%
            </div>
            <p className="text-xs text-gray-500">
              Mức độ tích cực tương tác và đặt câu hỏi định hướng với AI.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-amber-600 font-semibold">
            <span>🌟 Đạt mức xuất sắc</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full">
                Bước làm đã gửi
              </span>
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl sm:text-4xl font-black text-blue-950 mb-1">
              {currentUser.submittedStepsCount} <span className="text-lg text-gray-400 font-normal">bước</span>
            </div>
            <p className="text-xs text-gray-500">
              Số lượng bước suy nghĩ cá nhân bạn đã ghi nhận vào hệ thống.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-blue-600 font-semibold">
            <span>🎯 Đã vượt mục tiêu tuần</span>
          </div>
        </div>
      </div>

      {/* Weekly Goal Progress */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-blue-950">Mục tiêu tư duy tuần này</h3>
            <p className="text-xs text-gray-500 mt-0.5">Hoàn thành để nhận phần thưởng hạt dẻ và huy hiệu vinh danh</p>
          </div>
          <span className="bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full text-xs">
            +{weeklyGoal.rewardChestnuts} 🌰
          </span>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50/60 rounded-2xl p-5 border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl font-bold flex-shrink-0 shadow">
                🎯
              </div>
              <div>
                <h4 className="font-bold text-blue-950 text-base">{weeklyGoal.title}</h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  Đã thực hiện: <span className="font-bold text-blue-950">{weeklyGoal.current}</span> / {weeklyGoal.target} {weeklyGoal.unit}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-full sm:w-36 bg-gray-200 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full"
                  style={{ width: `${Math.min(100, (weeklyGoal.current / weeklyGoal.target) * 100)}%` }}
                ></div>
              </div>
              <span className="text-xs font-bold text-blue-950">
                {Math.round((weeklyGoal.current / weeklyGoal.target) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Encouraging Note from Teacher / AI */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-6 sm:p-8 shadow-sm border border-amber-200 flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 text-blue-950 flex items-center justify-center text-2xl flex-shrink-0 shadow">
          💌
        </div>
        <div>
          <h4 className="font-bold text-blue-950 text-base mb-1">Góc Nhắn Nhủ Yêu Thương (Không áp lực - Chỉ có khích lệ)</h4>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
            "Chào {currentUser.name}! Thầy cô và Thinky rất tự hào về sự kiên nhẫn của em trong tuần qua. Không quan trọng bài toán khó thế nào, quan trọng là em đã không bỏ cuộc và luôn tự đặt bút viết ra hướng đi đầu tiên. Hãy cứ tiếp tục phát huy tinh thần tuyệt vời này nhé!"
          </p>
          <div className="mt-3 text-xs font-bold text-amber-700">
            — Thầy Minh Quân & Cú mèo Thinky —
          </div>
        </div>
      </div>
    </div>
  );
};
