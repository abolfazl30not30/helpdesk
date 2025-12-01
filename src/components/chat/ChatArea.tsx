'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { HiPaperAirplane, HiBookOpen, HiUserGroup, HiLightBulb, HiSparkles } from 'react-icons/hi';
import { Button } from 'antd';
import { Agent, ChatMessage } from '@/src/data/mockData';
import UserMessage from './UserMessage';
import AgentMessage from './AgentMessage';
import TypingIndicator from './TypingIndicator';
import ChatHeader from './ChatHeader';

interface ChatAreaProps {
  agent: Agent;
  initialMessages: ChatMessage[];
}

// Map icon types to image paths (synced with AgentCard)
const iconImages: Record<string, string> = {
  word: '/agent-icon/word.png',
  powerpoint: '/agent-icon/powerpoint.png',
  powerbi: '/agent-icon/Power-BI.png',
  access: '/agent-icon/access.png',
  excel: '/agent-icon/excel.png',
  outlook: '/agent-icon/outlook.png',
};

// Suggested prompts based on agent type
const getSuggestedPrompts = (agent: Agent): string[] => {
  switch (agent.iconType) {
    case 'word':
      return ['چگونه فهرست مطالب خودکار ایجاد کنم؟', 'نحوه ادغام نامه‌ها چیست؟', 'تنظیمات صفحه‌بندی حرفه‌ای'];
    case 'excel':
      return ['فرمول VLOOKUP چگونه کار می‌کند؟', 'ایجاد Pivot Table', 'نمودار حرفه‌ای بسازم'];
    case 'powerpoint':
      return ['طراحی اسلاید جذاب', 'افزودن انیمیشن حرفه‌ای', 'قالب ارائه سازمانی'];
    case 'powerbi':
      return ['ایجاد داشبورد فروش', 'نوشتن فرمول DAX', 'اتصال به دیتابیس'];
    case 'access':
      return ['طراحی جدول پایگاه داده', 'نوشتن کوئری SQL', 'ایجاد فرم ورود اطلاعات'];
    case 'outlook':
      return ['تنظیم قوانین ایمیل خودکار', 'مدیریت تقویم جلسات', 'ایجاد امضای حرفه‌ای'];
    default:
      return ['چگونه می‌توانم کمکتان کنم؟', 'سوالی دارید؟', 'راهنمایی نیاز دارید؟'];
  }
};

export default function ChatArea({ agent, initialMessages }: ChatAreaProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const hasImage = agent.iconType in iconImages;
  const suggestedPrompts = getSuggestedPrompts(agent);

  // Fallback icons for agents without custom logos
  const getFallbackIcon = () => {
    switch (agent.iconType) {
      case 'onenote':
        return HiBookOpen;
      case 'teams':
        return HiUserGroup;
      default:
        return HiBookOpen;
    }
  };

  const FallbackIcon = getFallbackIcon();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText || isLoading) return;

    const userMessage: ChatMessage = {
      id: `m${Date.now()}`,
      type: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    setTimeout(() => {
      const agentMessage: ChatMessage = {
        id: `m${Date.now() + 1}`,
        type: 'agent',
        content: 'متشکرم از سوال شما. این یک پاسخ نمونه است که بعد از چند ثانیه نمایش داده می‌شود. در نسخه واقعی، این پاسخ از سرور دریافت خواهد شد.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentMessage]);
      setIsLoading(false);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleLike = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? { ...msg, liked: !msg.liked, disliked: false }
          : msg
      )
    );
  };

  const handleDislike = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? { ...msg, disliked: !msg.disliked, liked: false }
          : msg
      )
    );
  };

  const handleUpdate = (messageId: string) => {
    console.log('Update message:', messageId);
    setIsLoading(true);
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, content: 'این پاسخ به‌روزرسانی شده است. در نسخه واقعی، پاسخ جدید از سرور دریافت می‌شود.' }
            : msg
        )
      );
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <ChatHeader />
      
      {/* Messages Area - Increased padding x1.5 */}
      <div className="flex-1 overflow-y-auto px-9 lg:px-12 py-6 pb-8 custom-scrollbar">
        <div className="max-w-3xl mx-auto h-full">
          {/* Welcome Message - Show when no messages */}
          {messages.length === 0 && !isLoading ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              {/* Agent Icon with Animated Gradient */}
              <div 
                className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-[42%] animate-gradient-shift mb-6"
                style={{
                  background: 'linear-gradient(135deg, #0039b4 0%, #1e40af 25%, #3b82f6 50%, #0039b4 75%, #1e3a8a 100%)',
                  backgroundSize: '400% 400%',
                }}
              >
                <div className="absolute inset-1.5 rounded-[40%] bg-white/20 backdrop-blur-sm" />
                <div className="relative z-10">
                  {hasImage ? (
                    <Image
                      src={iconImages[agent.iconType]}
                      alt={agent.name}
                      width={56}
                      height={56}
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-lg"
                    />
                  ) : (
                    <FallbackIcon className="w-12 h-12 sm:w-14 sm:h-14 text-white drop-shadow-lg" />
                  )}
                </div>
              </div>

              {/* Welcome Text */}
              <div className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1e293b] mb-2">
                  سلام! من {agent.name} هستم
                </h2>
                <p className="text-sm sm:text-base text-[#64748b] max-w-md leading-relaxed">
                  {agent.description}
                </p>
              </div>

              {/* Suggested Prompts */}
              <div className="w-full max-w-lg">
                <div className="flex items-center justify-center gap-2 mb-4 text-[#64748b]">
                  <HiSparkles className="w-4 h-4" />
                  <span className="text-xs font-medium">پیشنهادات برای شروع</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                  {suggestedPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleSend(prompt)}
                      className="
                        group flex items-center gap-2 p-3 sm:p-4
                        bg-white/60 hover:bg-white/80
                        border border-white/50 hover:border-[#0039b4]/20
                        rounded-xl sm:rounded-2xl
                        text-right text-xs sm:text-sm text-[#1e293b]
                        transition-all duration-200
                        hover:shadow-[0_4px_16px_rgba(0,57,180,0.1)]
                        hover:scale-[1.02]
                      "
                    >
                      <HiLightBulb className="w-4 h-4 text-[#0039b4] flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="flex-1 line-clamp-2">{prompt}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) =>
                message.type === 'user' ? (
                  <UserMessage key={message.id} message={message} />
                ) : (
                  <AgentMessage
                    key={message.id}
                    message={message}
                    agent={agent}
                    onLike={handleLike}
                    onDislike={handleDislike}
                    onUpdate={handleUpdate}
                  />
                )
              )}
              {isLoading && <TypingIndicator agent={agent} />}
              <div ref={messagesEndRef} className="h-4" />
            </>
          )}
        </div>
      </div>

      {/* Input Area - Width matches message width */}
      <div className="border-t border-white/20 px-9 lg:px-12 py-4 bg-white/30 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="پیام خود را بنویسید..."
              className="
                flex-1 rounded-xl
                px-4 py-3 text-sm
                h-12
                bg-white border border-[#e2e8f0]
                text-[#1e293b] placeholder-[#94a3b8]
                focus:outline-none focus:border-[#0039b4] focus:ring-2 focus:ring-[#0039b4]/10
                transition-all duration-200
              "
              disabled={isLoading}
            />
            <Button
              type="primary"
              onClick={() => handleSend()}
              disabled={!inputValue.trim() || isLoading}
              icon={<HiPaperAirplane
                className={`
                  w-5 h-5
                  transition-transform duration-300 ease-out
                  ${inputValue.trim() ? '-rotate-90' : 'rotate-0'}
                `}
              />}
              className="
                !flex !items-center !justify-center
                !w-12 !h-12 !rounded-xl
                !bg-[#0039b4] !border-[#0039b4]
                !transition-all !duration-200
                !shadow-sm hover:!shadow-md
                hover:!bg-[#002d8f]
                disabled:!bg-[#94a3b8] disabled:!border-[#94a3b8]
              "
              aria-label="Send message"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
