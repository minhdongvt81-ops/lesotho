import React, { useState } from 'react';
import { Student, GiftItem } from '../types';
import { INITIAL_STUDENTS, GIFT_ITEMS } from '../data/mockData';
import { Award, Gift, Sparkles, CheckCircle2, Flame, ShoppingBag } from 'lucide-react';

interface LeaderboardShopProps {
  currentUser: Student;
  onRedeemGift: (gift: GiftItem) => void;
}

export const LeaderboardShop: React.FC<LeaderboardShopProps> = ({ currentUser, onRedeemGift }) => {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'shop'>('leaderboard');
  const [redeemedMessage, setRedeemedMessage] = useState<string | null>(null);

  const handleRedeem = (gift: GiftItem) => {
    if (currentUser.chestnuts < gift.cost) {
      alert('Bạn không đủ Hạt dẻ để đổi món quà này! Hãy chăm chỉ hỏi bài và tự thử nhé.');
      return;
    }
    onRedeemGift(gift);
    setRedeemedMessage(`Đổi thành công "${gift.name}"! Thầy cô sẽ liên hệ trao quà cho bạn.`);
    setTimeout(() => {
      setRedeemedMessage(null);
    }, 4000);
  };

  // Sort students by points descending
  const sortedStudents = [...INITIAL_STUDENTS].sort((a, b) => b.points - a.points);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn pb-12">
      {/* Header Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xl">
            🏆
          </div>
          <div>
            <h3 className="font-bold text-blue-950 text-lg">Xếp Hạng Tư Duy & Cửa Hàng Hạt Dẻ</h3>
            <p className="text-xs text-gray-500">Vinh danh chiến thần tự học và đổi quà độc quyền</p>
          </div>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
              activeTab === 'leaderboard'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-600 hover:text-blue-950'
            }`}
          >
            <Award className="w-4 h-4" /> Bảng xếp hạng
          </button>
          <button
            onClick={() => setActiveTab('shop')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
              activeTab === 'shop'
                ? 'bg-amber-500 text-blue-950 shadow'
                : 'text-gray-600 hover:text-blue-950'
            }`}
          >
            <Gift className="w-4 h-4" /> Cửa hàng Hạt dẻ
          </button>
        </div>
      </div>

      {redeemedMessage && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl shadow-lg flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎁</span>
            <div className="font-bold text-sm">{redeemedMessage}</div>
          </div>
          <CheckCircle2 className="w-6 h-6 text-emerald-100" />
        </div>
      )}

      {activeTab === 'leaderboard' ? (
        <div className="space-y-6">
          {/* Tiers overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-amber-700 to-amber-900 text-white p-4 rounded-2xl shadow-sm text-center">
              <div className="text-2xl mb-1">🥉</div>
              <div className="font-bold text-sm">Hạng Đồng</div>
              <div className="text-[11px] text-amber-200 mt-1">Dưới 500 điểm</div>
            </div>
            <div className="bg-gradient-to-br from-slate-400 to-slate-600 text-white p-4 rounded-2xl shadow-sm text-center">
              <div className="text-2xl mb-1">🥈</div>
              <div className="font-bold text-sm">Hạng Bạc</div>
              <div className="text-[11px] text-slate-200 mt-1">500 - 800 điểm</div>
            </div>
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 text-blue-950 p-4 rounded-2xl shadow-sm text-center font-semibold">
              <div className="text-2xl mb-1">🥇</div>
              <div className="font-bold text-sm">Hạng Vàng</div>
              <div className="text-[11px] text-blue-900 mt-1">800 - 1200 điểm</div>
            </div>
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-4 rounded-2xl shadow-sm text-center">
              <div className="text-2xl mb-1">💎</div>
              <div className="font-bold text-sm">Hạng Bạch kim</div>
              <div className="text-[11px] text-indigo-200 mt-1">Trên 1200 điểm</div>
            </div>
          </div>

          {/* Ranking Table */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 font-bold text-blue-950 text-sm flex items-center justify-between">
              <span>Bảng Xếp Hạng Lớp 11A1</span>
              <span className="text-xs text-gray-500 font-normal">Cập nhật thời gian thực</span>
            </div>

            <div className="divide-y divide-gray-100">
              {sortedStudents.map((st, index) => {
                const isCurrent = st.name === currentUser.name;
                return (
                  <div
                    key={st.id}
                    className={`px-6 py-4 flex items-center justify-between transition ${
                      isCurrent ? 'bg-blue-50/80 border-l-4 border-blue-600' : 'hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                          index === 0
                            ? 'bg-amber-400 text-blue-950 shadow'
                            : index === 1
                            ? 'bg-slate-300 text-blue-950'
                            : index === 2
                            ? 'bg-amber-600 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {index + 1}
                      </div>

                      <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-full object-cover border" />

                      <div>
                        <div className="font-bold text-blue-950 text-sm flex items-center gap-2">
                          {st.name}
                          {isCurrent && (
                            <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                              Bạn
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                          <span>Hạng {st.rank}</span>
                          <span>•</span>
                          <span className="text-orange-600 flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" /> {st.streakDays} ngày chuỗi
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-right">
                      <div>
                        <div className="font-black text-blue-950 text-sm">{st.points} đ</div>
                        <div className="text-xs text-amber-600 font-semibold">🌰 {st.chestnuts} Hạt dẻ</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* User Chestnut Bar */}
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-blue-950 rounded-3xl p-6 shadow-md flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/90 rounded-2xl flex items-center justify-center text-3xl shadow">
                🌰
              </div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-900/80">Số hạt dẻ của bạn</div>
              <div className="text-3xl font-black text-blue-950">{currentUser.chestnuts} Hạt dẻ</div>
            </div>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className="bg-blue-950 text-amber-300 font-bold px-4 py-2 rounded-xl text-xs shadow hover:bg-blue-900 transition"
            >
              Xem cách kiếm thêm hạt dẻ
            </button>
          </div>

          {/* Gift Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GIFT_ITEMS.map((gift) => {
              const canAfford = currentUser.chestnuts >= gift.cost;
              return (
                <div
                  key={gift.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition"
                >
                  <div>
                    <div className="h-48 overflow-hidden relative bg-gray-100">
                      <img src={gift.image} alt={gift.name} className="w-full h-full object-cover" />
                      <div className="absolute top-3 right-3 bg-amber-500 text-blue-950 font-black px-3 py-1 rounded-full text-xs shadow">
                        🌰 {gift.cost}
                      </div>
                      <div className="absolute top-3 left-3 bg-blue-950/70 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                        {gift.category}
                      </div>
                    </div>

                    <div className="p-5">
                      <h4 className="font-bold text-blue-950 text-base mb-1">{gift.name}</h4>
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{gift.description}</p>
                      <div className="text-[11px] text-gray-400 mt-2">Còn lại: {gift.stock} phần quà</div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => handleRedeem(gift)}
                      disabled={!canAfford}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition shadow ${
                        canAfford
                          ? 'bg-amber-500 hover:bg-amber-600 text-blue-950'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Đổi quà ngay' : 'Chưa đủ Hạt dẻ'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
