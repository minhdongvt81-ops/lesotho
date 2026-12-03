import { Student, GiftItem, WeeklyGoal } from '../types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Nguyễn Văn An',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 340,
    points: 1250,
    rank: 'Bạch kim',
    riskLevel: 'green',
    selfTrialRate: 92,
    proactiveRate: 95,
    submittedStepsCount: 28,
    streakDays: 12,
    lastActive: 'Hôm nay, 10:30',
    notes: 'Học sinh xuất sắc, luôn tự giải quyết trước khi hỏi AI.'
  },
  {
    id: 's2',
    name: 'Trần Thị Bình',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 210,
    points: 890,
    rank: 'Vàng',
    riskLevel: 'green',
    selfTrialRate: 85,
    proactiveRate: 88,
    submittedStepsCount: 19,
    streakDays: 7,
    lastActive: 'Hôm nay, 09:15',
    notes: 'Tiến bộ rõ rệt trong môn Toán tuần này.'
  },
  {
    id: 's3',
    name: 'Lê Hoàng Cường',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 95,
    points: 450,
    rank: 'Bạc',
    riskLevel: 'yellow',
    selfTrialRate: 58,
    proactiveRate: 65,
    submittedStepsCount: 8,
    streakDays: 3,
    lastActive: 'Hôm qua, 20:40',
    notes: 'Hay bấm xem lời giải quá nhanh, cần nhắc nhở tự thử trước.'
  },
  {
    id: 's4',
    name: 'Phạm Thị Dung',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 40,
    points: 220,
    rank: 'Đồng',
    riskLevel: 'red',
    selfTrialRate: 30,
    proactiveRate: 40,
    submittedStepsCount: 3,
    streakDays: 1,
    lastActive: '3 ngày trước',
    notes: 'Nguy cơ tụt lại, ít tương tác với gia sư AI, cần giáo viên hỗ trợ trực tiếp.'
  },
  {
    id: 's5',
    name: 'Hoàng Minh Đức',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 180,
    points: 780,
    rank: 'Vàng',
    riskLevel: 'green',
    selfTrialRate: 80,
    proactiveRate: 82,
    submittedStepsCount: 16,
    streakDays: 6,
    lastActive: 'Hôm nay, 08:00',
    notes: 'Tư duy logic tốt, tích cực đặt câu hỏi gợi ý.'
  },
  {
    id: 's6',
    name: 'Vũ Thị Hoa',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 120,
    points: 540,
    rank: 'Bạc',
    riskLevel: 'yellow',
    selfTrialRate: 55,
    proactiveRate: 60,
    submittedStepsCount: 9,
    streakDays: 4,
    lastActive: 'Hôm qua, 15:20',
    notes: 'Cần khuyến khích viết bước làm ra nháp trước khi bấm xem gợi ý.'
  },
  {
    id: 's7',
    name: 'Đỗ Văn Hùng',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 290,
    points: 1100,
    rank: 'Bạch kim',
    riskLevel: 'green',
    selfTrialRate: 90,
    proactiveRate: 93,
    submittedStepsCount: 25,
    streakDays: 10,
    lastActive: 'Hôm nay, 11:05',
    notes: 'Dẫn đầu lớp môn Vật lý.'
  },
  {
    id: 's8',
    name: 'Bùi Thị Linh',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    class: '11A1',
    chestnuts: 60,
    points: 310,
    rank: 'Đồng',
    riskLevel: 'red',
    selfTrialRate: 35,
    proactiveRate: 45,
    submittedStepsCount: 4,
    streakDays: 2,
    lastActive: '2 ngày trước',
    notes: 'Còn rụt rè khi hỏi bài, cần động viên thêm.'
  }
];

export const GIFT_ITEMS: GiftItem[] = [
  {
    id: 'g1',
    name: 'Bút bi cao cấp ThinkBridge',
    cost: 100,
    category: 'Dụng cụ học tập',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=300&auto=format&fit=crop&q=80',
    description: 'Bút mực gel êm ái, tiếp sức cho mọi buổi giải bài tập.',
    stock: 25
  },
  {
    id: 'g2',
    name: 'Sổ tay tư duy lò xo A5',
    cost: 180,
    category: 'Dụng cụ học tập',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&auto=format&fit=crop&q=80',
    description: 'Sổ tay chuyên dụng để ghi lại nhật ký tư duy và sơ đồ tư duy.',
    stock: 15
  },
  {
    id: 'g3',
    name: 'Huy hiệu "Chiến thần tự học"',
    cost: 250,
    category: 'Vật phẩm vinh danh',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80',
    description: 'Huy hiệu kim loại độc quyền gắn cặp sách khẳng định tinh thần tự chủ.',
    stock: 10
  },
  {
    id: 'g4',
    name: 'Vé miễn 1 bài kiểm tra miệng',
    cost: 500,
    category: 'Đặc quyền lớp học',
    image: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=300&auto=format&fit=crop&q=80',
    description: 'Đặc quyền siêu hot phối hợp cùng giáo viên bộ môn!',
    stock: 3
  }
];

export const INITIAL_WEEKLY_GOAL: WeeklyGoal = {
  title: 'Thử sức trước khi xem đáp án',
  current: 4,
  target: 5,
  unit: 'lần',
  rewardChestnuts: 50,
  completed: false
};

export const SAMPLE_QUESTIONS = [
  {
    subject: 'Toán học',
    title: 'Giải phương trình bậc hai: x² - 5x + 6 = 0',
    prompt: 'Em chào thầy cô/Thinky! Em đang gặp khó khăn với phương trình x² - 5x + 6 = 0. Em nên bắt đầu phân tích từ đâu ạ?'
  },
  {
    subject: 'Vật lý',
    title: 'Tính vận tốc vật rơi tự do sau 3 giây',
    prompt: 'Thầy/cô ơi, vật rơi tự do từ độ cao h với g = 9.8 m/s². Sau 3 giây vận tốc v bằng bao nhiêu và tính thế nào ạ?'
  },
  {
    subject: 'Hóa học',
    title: 'Cân bằng phương trình oxi hóa khử',
    prompt: 'Em chưa biết cách xác định số oxi hóa để cân bằng phương trình Cu + HNO₃ đặc nóng. Thinky gợi ý giúp em bước 1 nhé.'
  },
  {
    subject: 'Ngữ văn',
    title: 'Phân tích khổ 1 bài thơ Tây Tiến',
    prompt: 'Em muốn viết đoạn văn cảm nhận về 4 câu đầu bài Tây Tiến của Quang Dũng nhưng chưa biết triển khai ý chính ra sao ạ.'
  }
];
