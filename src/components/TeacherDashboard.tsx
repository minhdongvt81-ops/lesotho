import React, { useState } from 'react';
import { Student } from '../types';
import { Users, AlertTriangle, CheckCircle2, Search, Filter, Calendar, Edit3, X, Sparkles, ShieldAlert } from 'lucide-react';

interface TeacherDashboardProps {
  students: Student[];
  onUpdateStudentNotes: (studentId: string, newNotes: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ students, onUpdateStudentNotes }) => {
  const [filterRisk, setFilterRisk] = useState<'all' | 'green' | 'yellow' | 'red'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-12-03');

  // Modal for editing intervention notes
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [notesText, setNotesText] = useState('');

  const filteredStudents = students.filter(st => {
    const matchesRisk = filterRisk === 'all' || st.riskLevel === filterRisk;
    const matchesSearch = st.name.toLowerCase().includes(searchQuery.toLowerCase()) || st.class.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRisk && matchesSearch;
  });

  const greenCount = students.filter(s => s.riskLevel === 'green').length;
  const yellowCount = students.filter(s => s.riskLevel === 'yellow').length;
  const redCount = students.filter(s => s.riskLevel === 'red').length;
  const avgSelfTrial = Math.round(students.reduce((acc, s) => acc + s.selfTrialRate, 0) / students.length);

  const handleOpenNotes = (st: Student) => {
    setEditingStudent(st);
    setNotesText(st.notes || '');
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    onUpdateStudentNotes(editingStudent.id, notesText);
    setEditingStudent(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fadeIn pb-12">
      {/* Header & Date / Class Filter */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full text-xs mb-2">
            <Users className="w-3.5 h-3.5" /> Bảng điều khiển giáo viên lớp 11A1
          </div>
          <h2 className="text-2xl font-black text-blue-950">Theo dõi năng lực & Tỷ lệ tự thử của học sinh</h2>
          <p className="text-xs text-gray-500 mt-1">Nhanh chóng phát hiện học sinh cần hỗ trợ để can thiệp kịp thời</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-300 px-3 py-2 rounded-xl text-xs font-semibold text-blue-950">
            <Calendar className="w-4 h-4 text-blue-600" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
            👥
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500">Sĩ số lớp</div>
            <div className="text-2xl font-black text-blue-950">{students.length} học sinh</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">100% hoạt động tuần này</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xl">
            📈
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500">TB tỷ lệ tự thử</div>
            <div className="text-2xl font-black text-blue-950">{avgSelfTrial}%</div>
            <div className="text-[11px] text-blue-600 font-semibold mt-0.5">Mức độ tự giác cao</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xl">
            ⚠️
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500">Cần chú ý (Vàng)</div>
            <div className="text-2xl font-black text-amber-600">{yellowCount} học sinh</div>
            <div className="text-[11px] text-amber-700 font-semibold mt-0.5">Cần nhắc nhở tự thử</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xl">
            🚨
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500">Cần can thiệp (Đỏ)</div>
            <div className="text-2xl font-black text-rose-600">{redCount} học sinh</div>
            <div className="text-[11px] text-rose-700 font-semibold mt-0.5">Cần hỗ trợ trực tiếp</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Search className="w-4 h-4 text-gray-400 ml-2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm tên học sinh..."
            className="bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs w-full sm:w-64 focus:outline-none focus:border-blue-600 text-blue-950"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilterRisk('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              filterRisk === 'all' ? 'bg-blue-600 text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Tất cả ({students.length})
          </button>
          <button
            onClick={() => setFilterRisk('green')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              filterRisk === 'green' ? 'bg-emerald-600 text-white shadow' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }`}
          >
            🟢 An toàn ({greenCount})
          </button>
          <button
            onClick={() => setFilterRisk('yellow')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              filterRisk === 'yellow' ? 'bg-amber-500 text-blue-950 shadow' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            🟡 Cần chú ý ({yellowCount})
          </button>
          <button
            onClick={() => setFilterRisk('red')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              filterRisk === 'red' ? 'bg-rose-600 text-white shadow' : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
            }`}
          >
            🔴 Cần can thiệp ({redCount})
          </button>
        </div>
      </div>

      {/* Student List Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider border-b border-gray-100">
                <th className="py-4 px-6">Học sinh</th>
                <th className="py-4 px-6">Mức rủi ro</th>
                <th className="py-4 px-6">Tỷ lệ tự thử</th>
                <th className="py-4 px-6">Chủ động hỏi</th>
                <th className="py-4 px-6">Bước làm</th>
                <th className="py-4 px-6">Ghi chú can thiệp</th>
                <th className="py-4 px-6 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredStudents.map((st) => (
                <tr key={st.id} className="hover:bg-blue-50/40 transition">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-full object-cover border" />
                      <div>
                        <div className="font-bold text-blue-950">{st.name}</div>
                        <div className="text-xs text-gray-500">Hoạt động: {st.lastActive}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    {st.riskLevel === 'green' && (
                      <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-600"></span> An toàn
                      </span>
                    )}
                    {st.riskLevel === 'yellow' && (
                      <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full text-xs">
                        <span className="w-2 h-2 rounded-full bg-amber-600"></span> Cần chú ý
                      </span>
                    )}
                    {st.riskLevel === 'red' && (
                      <span className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full text-xs">
                        <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span> Cần can thiệp
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-bold text-blue-950">{st.selfTrialRate}%</div>
                    <div className="w-24 bg-gray-200 h-1.5 rounded-full mt-1 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          st.selfTrialRate > 80 ? 'bg-emerald-500' : st.selfTrialRate > 50 ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${st.selfTrialRate}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-semibold text-blue-950">{st.proactiveRate}%</td>
                  <td className="py-4 px-6 font-semibold text-blue-950">{st.submittedStepsCount} bước</td>
                  <td className="py-4 px-6 max-w-xs">
                    <p className="text-xs text-gray-600 italic truncate" title={st.notes}>
                      {st.notes || 'Chưa có ghi chú.'}
                    </p>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => handleOpenNotes(st)}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-3 py-1.5 rounded-xl text-xs transition inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Ghi chú
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Notes Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-4 border-blue-600 relative">
            <button
              onClick={() => setEditingStudent(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <img src={editingStudent.avatar} alt={editingStudent.name} className="w-12 h-12 rounded-full object-cover border-2 border-blue-600" />
              <div>
                <h3 className="font-bold text-blue-950 text-base">Ghi chú can thiệp</h3>
                <p className="text-xs text-gray-500">Học sinh: {editingStudent.name} ({editingStudent.class})</p>
              </div>
            </div>

            <form onSubmit={handleSaveNotes} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-blue-950 mb-1">
                  Nhận xét / Kế hoạch hỗ trợ của giáo viên:
                </label>
                <textarea
                  rows={4}
                  value={notesText}
                  onChange={(e) => setNotesText(e.target.value)}
                  placeholder="Ví dụ: Đã trao đổi trực tiếp trong giờ giải lao, khuyến khích em tự viết bước 1 ra nháp..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 text-blue-950"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 rounded-xl transition text-xs"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition text-xs shadow"
                >
                  Lưu ghi chú
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
