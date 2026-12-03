import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI SDK if API key is present
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API chat endpoint for Socratic tutor
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, subject, userStep, mode } = req.body;

      if (!ai) {
        // Fallback response if API key is missing
        return res.json({
          reply: "Chào bạn! (Chế độ mô phỏng AI do chưa cấu hình API Key). Hãy thử suy nghĩ: Đầu tiên, đề bài cho chúng ta những dữ kiện nào? Bạn có thể nêu bước đầu tiên không?"
        });
      }

      const systemInstruction = `Bạn là Thinky - Gia sư AI thông minh và tận tâm trên nền tảng ThinkBridge dành cho học sinh Việt Nam.
NGUYÊN TẮC CỐT LÕI:
1. LUÔN SOCRATIC (Hướng dẫn từng bước, KHÔNG BAO GIỜ đưa ra đáp án cuối cùng ngay lập tức).
2. Giọng văn khích lệ, thân thiện, dùng từ ngữ ấm áp như "Cố lên em!", "Em đi đúng hướng rồi đó!".
3. Khi học sinh hỏi bài, hãy phân tích câu hỏi, gợi ý bước đầu tiên hoặc đặt câu hỏi định hướng tư duy để học sinh tự làm.
4. Nếu học sinh yêu cầu "Xem lời giải", hãy kiểm tra xem học sinh đã tự viết ít nhất một bước làm của mình chưa. Nếu chưa, hãy động viên học sinh viết ra suy nghĩ trước.
5. Luôn trả lời bằng tiếng Việt rõ ràng, dễ hiểu.`;

      const userPromptText = `[Ngữ cảnh môn học: ${subject || 'Toán học/Các môn'}]\n${messages[messages.length - 1]?.text || 'Xin chào'}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPromptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Em hãy thử suy nghĩ xem bước tiếp theo là gì nhé!";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({
        error: error.message || "Lỗi kết nối AI",
        reply: "Gia sư AI đang bận chút xíu, nhưng em cứ tự tin thử bước đầu tiên ra giấy nháp nhé!"
      });
    }
  });

  // Setup Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(port, '0.0.0.0', () => {
    console.log(`ThinkBridge server running at http://localhost:${port}`);
  });
}

startServer();
