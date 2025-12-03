'use client';

import { useState } from 'react';
import type { ConversationMessage } from '@/src/types/chatUi';

interface UserMessageProps {
  message: ConversationMessage;
}

export default function UserMessage({ message }: UserMessageProps) {
  const [showTime, setShowTime] = useState(false);

  const formatTime = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);

    const isToday = messageDate.toDateString() === now.toDateString();
    const isYesterday = new Date(now.setDate(now.getDate() - 1)).toDateString() === messageDate.toDateString();

    const time = new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);

    if (isToday) {
      return `امروز، ${time}`;
    } else if (isYesterday) {
      return `دیروز، ${time}`;
    } else {
      const dateStr = new Intl.DateTimeFormat('fa-IR', {
        month: 'long',
        day: 'numeric',
      }).format(date);
      return `${dateStr}، ${time}`;
    }
  };

  return (
    <div className="flex justify-end mb-6 animate-fade-in">
      <div className="flex flex-col items-end max-w-[80%] lg:max-w-[70%]">
        <div
          className="relative group"
          onMouseEnter={() => setShowTime(true)}
          onMouseLeave={() => setShowTime(false)}
        >
          {/* Time shown above message on hover */}
          {showTime && (
            <div className="absolute -top-6 left-0 text-xs text-[#64748b] animate-fade-in whitespace-nowrap">
              {formatTime(message.timestamp)}
            </div>
          )}
          <div className="bg-[#0039b4] text-white rounded-2xl rounded-br-md px-5 py-3 shadow-sm">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
