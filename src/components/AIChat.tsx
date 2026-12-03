import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, Student } from '../types';
import { Sparkles, Send, Image as ImageIcon, Lightbulb, ArrowRight, HelpCircle, CheckCircle2, Award, X, ShieldAlert } from 'lucide-react';

interface AIChatProps {
  currentUser: Student;
  onUpdateChestnuts: (added: number) => void;
  initialPrompt?: string;
  initialSubject?: string;
}

export const AIChat: React.FC<AIChatProps> = ({
  currentUser,
  onUpdateChestnuts,
  initialPrompt = '',
  initialSubject = 'Toán học',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Chào bạn! Mình là Thinky - Gia sư AI định hướng tư duy. Bạn đang gặp khó khăn ở bài tập nào? Hãy gửi đề bài hoặc câu hỏi cho mình nhé, chúng ta sẽ cùng phân tích từng bước một!',
      timestamp: 'Vừa xong',
    },
  ]);
  const [inputMessage, setInputMessage] = useState(initialPrompt);
  const [subject, setSubject] = useState(initialSubject);
  const [isLoading, setIsLoading] = useState(false);

  // Self-Trial Gate Modal state
  const [isSelfTrialModalOpen, setIsSelfTrialModalOpen] = useState(false);
  const [userStepDraft, setUserStepDraft] = useState('');
  const [solutionUnlocked, setSolutionUnlocked] = useState(false);

  // Celebration banner state
  const [showCelebration, setShowCelebration] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt) {
      setInputMessage(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.sender === 'user' ? 'user' : 'model', text: m.text })),
          subject,
        }),
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply || 'Em hãy thử viết ra giấy bước đầu tiên nhé!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([...newMessages, aiMsg]);
    } catch (err) {
      console.error(err);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'Thinky đang kết nối mạng chập chờn, nhưng em hãy tự tin thử phân tích giả thiết đề bài ra nháp nhé!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([...newMessages, aiMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (actionType: 'hint' | 'continue' | 'solution') => {
    if (actionType === 'hint') {
      handleSendMessage('Dạ Thinky cho em xin thêm một gợi ý nhỏ định hướng bước tiếp theo ạ!');
    } else if (actionType === 'continue') {
      handleSendMessage('Dạ em đã hiểu bước này, chúng ta tiếp tục triển khai như thế nào ạ?');
    } else if (actionType === 'solution') {
      if (!solutionUnlocked) {
        // Trigger Self-Trial Gate
        setIsSelfTrialModalOpen(true);
      } else {
        // Already unlocked, show full solution
        handleSendMessage('Dạ em muốn xem toàn bộ lời giải chi tiết cho bài này ạ.');
      }
    }
  };

  const handleUnlockSolutionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userStepDraft.trim()) return;

    setSolutionUnlocked(true);
    setIsSelfTrialModalOpen(false);
    setShowCelebration(true);
    onUpdateChestnuts(15); // Reward 15 chestnuts for self-trial effort!

    // Add user step to chat and unlock solution
    const stepMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: `[Bước tự thử của em]: ${userStepDraft}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const solutionAiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'ai',
      text: 'TUYỆT VỜI! Em đã tự suy nghĩ và viết ra bước làm rất xuất sắc. Thưởng cho em +15 Hạt dẻ 🌰!\n\nDưới đây là toàn bộ lời giải chi tiết để em đối chiếu:\n1. Phân tích dữ kiện và điều kiện xác định.\n2. Áp dụng công thức biến đổi tương đương.\n3. Kết luận nghiệm chính xác.\n\nEm thấy chỗ nào còn thắc mắc không?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSolutionUnlocked: true,
    };

    setMessages(prev => [...prev, stepMsg, solutionAiMsg]);
    setUserStepDraft('');

    setTimeout(() => {
      setShowCelebration(false);
    }, 5000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-fadeIn pb-12">
      {/* Subject and Mode Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            🦉
          </div>
          <div>
            <h3 className="font-bold text-blue-950 text-base">Gia sư AI Socratic (Thinky)</h3>
            <p className="text-xs text-gray-500">Định hướng từng bước - Không đưa đáp án ngay lập tức</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-600">Môn học:</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-medium text-blue-950 focus:outline-none focus:border-blue-500"
          >
            <option value="Toán học">Toán học</option>
            <option value="Vật lý">Vật lý</option>
            <option value="Hóa học">Hóa học</option>
            <option value="Ngữ văn">Ngữ văn</option>
            <option value="Tiếng Anh">Tiếng Anh</option>
          </select>
        </div>
      </div>

      {/* Celebration Banner */}
      {showCelebration && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4 rounded-2xl shadow-lg flex items-center justify-between animate-bounce">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎉</span>
            <div>
              <div className="font-bold text-base">Hoan hô tinh thần tự học có trách nhiệm!</div>
              <p className="text-xs text-amber-100">Bạn đã hoàn thành cổng tự thử và nhận thành công +15 Hạt dẻ 🌰.</p>
            </div>
          </div>
          <Award className="w-8 h-8 text-amber-200" />
        </div>
      )}

      {/* Chat Messages Container */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col h-[520px]">
        {/* Messages list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {msg.sender === 'ai' ? (
                <div className="w-9 h-9 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center font-bold flex-shrink-0 shadow">
                  🦉
                </div>
              ) : (
                <img
                  src={currentUser.avatar}
                  alt="User"
                  className="w-9 h-9 rounded-full object-cover border-2 border-blue-600 flex-shrink-0"
                />
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-2xs ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-gray-100 text-blue-950 rounded-tl-none border border-gray-200/60'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div
                  className={`text-[10px] mt-1 text-right ${
                    msg.sender === 'user' ? 'text-blue-200' : 'text-gray-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center font-bold shadow">
                🦉
              </div>
              <div className="bg-gray-100 text-gray-500 rounded-2xl px-4 py-3 text-sm rounded-tl-none flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
                Thinky đang suy nghĩ từng bước định hướng cho bạn...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 3 Action Buttons under chat */}
        <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => handleActionClick('hint')}
            className="bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-2xs transition flex items-center gap-1.5"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Gợi ý thêm
          </button>
          <button
            onClick={() => handleActionClick('continue')}
            className="bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-2xs transition flex items-center gap-1.5"
          >
            <ArrowRight className="w-3.5 h-3.5 text-blue-600" /> Tiếp tục bước sau
          </button>
          <button
            onClick={() => handleActionClick('solution')}
            className="bg-amber-500 hover:bg-amber-600 text-blue-950 px-3 py-1.5 rounded-xl text-xs font-bold shadow-2xs transition flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Xem lời giải (Cổng tự thử)
          </button>
        </div>

        {/* Input box */}
        <div className="p-4 bg-white border-t border-gray-100 rounded-b-3xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => {
                const sampleImagePrompt = "Dạ em gửi ảnh bài toán hình học không gian, thầy/cô gợi ý giúp em cách dựng hình chiếu ạ.";
                handleSendMessage(sampleImagePrompt);
              }}
              title="Tải ảnh bài tập (Demo)"
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition flex items-center justify-center"
            >
              <ImageIcon className="w-5 h-5 text-blue-600" />
            </button>

            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Nhập câu hỏi hoặc bước làm của bạn..."
              className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 text-blue-950"
            />

            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-bold text-sm transition shadow flex items-center gap-1.5"
            >
              <span>Gửi</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="text-[11px] text-gray-400 mt-2 text-center">
            💡 ThinkBridge khuyến khích bạn tự suy nghĩ trước khi xem đáp án để rèn luyện tư duy bền vững.
          </div>
        </div>
      </div>

      {/* Self-Trial Gate Modal */}
      {isSelfTrialModalOpen && (
        <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-400 relative">
            <button
              onClick={() => setIsSelfTrialModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-5">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-blue-950">Cổng Tự Thử (Self-Trial Gate)</h3>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Để mở khóa toàn bộ lời giải chi tiết và nhận thưởng <span className="font-bold text-amber-600">+15 Hạt dẻ</span>, bạn cần viết ít nhất <span className="font-bold text-blue-950">một bước suy nghĩ hoặc cách giải của riêng mình</span> trước!
              </p>
            </div>

            <form onSubmit={handleUnlockSolutionSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-blue-950 mb-1">
                  Bước làm của bạn (hoặc ý tưởng ban đầu):
                </label>
                <textarea
                  rows={4}
                  value={userStepDraft}
                  onChange={(e) => setUserStepDraft(e.target.value)}
                  placeholder="Ví dụ: Theo em bước đầu tiên là đặt ẩn phụ t = x² - 5x hoặc chuyển vế phương trình..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 text-blue-950"
                  required
                />
              </div>

              <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 flex items-center gap-2 text-xs text-blue-800">
                <span>🦉</span>
                <span>Thành thật với bản thân là chìa khóa vàng giúp não bộ ghi nhớ sâu hơn!</span>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSelfTrialModalOpen(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition text-sm"
                >
                  Quay lại tự suy nghĩ
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold py-3 rounded-xl transition text-sm shadow"
                >
                  Gửi bước làm & Mở lời giải (+15 🌰)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
