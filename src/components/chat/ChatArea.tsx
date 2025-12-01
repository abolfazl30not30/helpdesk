'use client';

import { useState, useRef, useEffect } from 'react';
import { HiPaperAirplane } from 'react-icons/hi';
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

export default function ChatArea({ agent, initialMessages }: ChatAreaProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `m${Date.now()}`,
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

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

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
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
      <div className="flex-1 overflow-y-auto p-6 lg:p-8 custom-scrollbar">
        <div className="max-w-4xl mx-auto">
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
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-[#64748b]/10 p-4 lg:p-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end gap-3">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="پیام خود را بنویسید..."
              className="
                flex-1 resize-none rounded-2xl
                px-5 py-3 text-sm
                bg-white border border-[#64748b]/20
                text-[#1e293b] placeholder-[#64748b]
                focus:outline-none focus:border-[#0b2d87] focus:ring-2 focus:ring-[#0b2d87]/10
                transition-all duration-200
                max-h-[120px]
              "
              rows={1}
              disabled={isLoading}
            />
            <Button
              type="primary"
              onClick={handleSend}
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
                !w-12 !h-12 !rounded-2xl
                !transition-all !duration-200
                !shadow-sm hover:!shadow-md
                disabled:!bg-[#64748b]/30
              "
              aria-label="Send message"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


