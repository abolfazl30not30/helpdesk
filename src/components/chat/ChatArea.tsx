'use client';

import { useState, useRef, useEffect } from 'react';
import { HiPaperAirplane, HiOutlineChat } from 'react-icons/hi';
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

// Suggested prompts based on agent type
const getSuggestedPrompts = (agent: Agent): string[] => {
  switch (agent.iconType) {
    case 'word':
      return [
        'چگونه می‌توانم یک فهرست مطالب خودکار در ورد ایجاد کنم؟',
        'نحوه صحیح ادغام نامه‌ها (Mail Merge) در ورد چیست؟',
        'تنظیمات صفحه‌بندی حرفه‌ای برای اسناد رسمی'
      ];
    case 'excel':
      return [
        'فرمول VLOOKUP چگونه کار می‌کند و چه کاربردی دارد؟',
        'چطور یک Pivot Table حرفه‌ای ایجاد کنم؟',
        'راهنمای ساخت نمودارهای حرفه‌ای برای گزارش‌های مالی'
      ];
    case 'powerpoint':
      return [
        'اصول طراحی اسلایدهای جذاب و حرفه‌ای چیست؟',
        'چگونه انیمیشن‌های حرفه‌ای به ارائه اضافه کنم؟',
        'بهترین قالب‌های ارائه برای جلسات سازمانی'
      ];
    case 'powerbi':
      return [
        'چگونه یک داشبورد فروش تعاملی بسازم؟',
        'آموزش نوشتن فرمول‌های DAX کاربردی',
        'نحوه اتصال به منابع داده مختلف در Power BI'
      ];
    case 'access':
      return [
        'چگونه یک پایگاه داده با جداول مرتبط طراحی کنم؟',
        'راهنمای نوشتن کوئری‌های SQL در اکسس',
        'طراحی فرم‌های ورود اطلاعات کاربرپسند'
      ];
    case 'outlook':
      return [
        'چگونه قوانین خودکار برای مدیریت ایمیل‌ها تنظیم کنم؟',
        'بهترین روش‌های مدیریت تقویم و جلسات در Outlook',
        'ایجاد امضای ایمیل حرفه‌ای با لوگو و اطلاعات تماس'
      ];
    default:
      return [
        'چگونه می‌توانم به بهترین شکل از شما کمک بگیرم؟',
        'چه سوالاتی می‌توانم از شما بپرسم؟',
        'قابلیت‌های اصلی شما چیست؟'
      ];
  }
};

export default function ChatArea({ agent, initialMessages }: ChatAreaProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = getSuggestedPrompts(agent);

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

  const isDisabled = !inputValue.trim() || isLoading;

  return (
    <div className="w-full h-full flex flex-col">
      <ChatHeader />
      
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-9 lg:px-12 py-6 pb-8 custom-scrollbar">
        <div className="max-w-3xl mx-auto h-full">
          {/* Welcome Message - Show when no messages */}
          {messages.length === 0 && !isLoading ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              {/* Welcome Text - No logo */}
              <div className="mb-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1e293b] mb-3">
                  سلام! من <span className="text-[#0039b4]">{agent.name}</span> هستم
                </h2>
                <p className="text-sm sm:text-base text-[#64748b] max-w-md leading-relaxed">
                  {agent.description}
                </p>
              </div>

              {/* Suggested Prompts - With color and icon */}
              <div className="w-full max-w-xl">
                <p className="text-xs text-[#94a3b8] mb-4">
                  می‌توانید یکی از سوالات زیر را بپرسید:
                </p>
                <div className="space-y-2.5">
                  {suggestedPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleSend(prompt)}
                      className="
                        group w-full flex items-center gap-3 text-right px-4 py-3.5
                        bg-[#E7EEFF]/30 hover:bg-[#E7EEFF]/60
                        border border-[#0039b4]/10 hover:border-[#0039b4]/30
                        rounded-xl
                        text-sm text-[#1e293b] hover:text-[#0039b4]
                        transition-all duration-200
                        hover:shadow-[0_2px_12px_rgba(0,57,180,0.1)]
                      "
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#0039b4]/10 flex items-center justify-center group-hover:bg-[#0039b4]/20 transition-colors">
                        <HiOutlineChat className="w-4 h-4 text-[#0039b4]" />
                      </div>
                      <span className="flex-1">{prompt}</span>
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

      {/* Input Area */}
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
              disabled={isDisabled}
              icon={<HiPaperAirplane
                className={`
                  w-5 h-5
                  transition-transform duration-300 ease-out
                  ${inputValue.trim() ? '-rotate-90' : 'rotate-0'}
                `}
              />}
              className={`
                !flex !items-center !justify-center
                !w-12 !h-12 !rounded-xl
                !transition-all !duration-200
                !shadow-sm
                ${isDisabled 
                  ? '!bg-[#cbd5e1] !border-[#cbd5e1] !cursor-default hover:!bg-[#cbd5e1] hover:!border-[#cbd5e1] hover:!shadow-sm' 
                  : '!bg-[#0039b4] !border-[#0039b4] hover:!bg-[#002d8f] hover:!shadow-md'
                }
              `}
              style={isDisabled ? { cursor: 'default' } : undefined}
              aria-label="Send message"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
