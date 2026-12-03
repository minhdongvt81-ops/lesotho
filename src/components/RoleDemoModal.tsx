import React from 'react';
import { Role } from '../types';
import { Sparkles, GraduationCap, UserCheck, X } from 'lucide-react';

interface RoleDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: Role;
  setRoleAndTab: (role: Role, tab: string) => void;
}

export const RoleDemoModal: React.FC<RoleDemoModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  setRoleAndTab,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border-4 border-amber-400 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3 text-amber-600">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-blue-950">Chọn Vai Trò Trải Nghiệm Demo</h3>
          <p className="text-sm text-gray-600 mt-1">
            ThinkBridge hỗ trợ 2 góc nhìn: Học sinh rèn luyện tư duy và Giáo viên quản lý lớp học.
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => {
              setRoleAndTab('student', 'home');
              onClose();
            }}
            className={`w-full p-4 rounded-xl border-2 text-left transition flex items-center gap-4 ${
              currentRole === 'student'
                ? 'border-blue-600 bg-blue-50/80 shadow-md'
                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-blue-950 text-base">Học sinh demo (Nguyễn Văn An)</div>
              <p className="text-xs text-gray-600">Hỏi bài với AI Socratic, tích hạt dẻ, đổi quà, xem nhật ký tư duy.</p>
            </div>
          </button>

          <button
            onClick={() => {
              setRoleAndTab('teacher', 'teacher_dashboard');
              onClose();
            }}
            className={`w-full p-4 rounded-xl border-2 text-left transition flex items-center gap-4 ${
              currentRole === 'teacher'
                ? 'border-amber-500 bg-amber-50/80 shadow-md'
                : 'border-gray-200 hover:border-amber-300 hover:bg-gray-50'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-amber-500 text-blue-950 flex items-center justify-center flex-shrink-0 font-bold">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-blue-950 text-base">Giáo viên demo (Thầy Minh Quân)</div>
              <p className="text-xs text-gray-600">Bảng điều khiển lớp 11A1, bộ lọc rủi ro xanh-vàng-đỏ, ghi chú can thiệp.</p>
            </div>
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition shadow"
        >
          Tiếp tục trải nghiệm
        </button>
      </div>
    </div>
  );
};
