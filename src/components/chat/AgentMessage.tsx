'use client';

import { useState } from 'react';
import { HiThumbUp, HiThumbDown, HiOutlineDatabase } from 'react-icons/hi';
import { Button, Tooltip } from 'antd';
import { ChatMessage, Agent } from '@/src/data/mockData';

interface AgentMessageProps {
  message: ChatMessage;
  agent: Agent;
  onLike?: (messageId: string) => void;
  onDislike?: (messageId: string) => void;
  onUpdate?: (messageId: string) => void;
}

export default function AgentMessage({ message, onLike, onDislike, onUpdate }: AgentMessageProps) {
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
    <div className="flex justify-start mb-6 animate-fade-in">
      <div className="max-w-[80%] lg:max-w-[70%]">
        <div
          className="relative group"
          onMouseEnter={() => setShowTime(true)}
          onMouseLeave={() => setShowTime(false)}
        >
          {/* Time shown above message on hover */}
          {showTime && (
            <div className="absolute -top-6 right-0 text-xs text-[#64748b] animate-fade-in whitespace-nowrap">
              {formatTime(message.timestamp)}
            </div>
          )}
          {/* Message content - No bubble, just text */}
          <div className="text-[#1e293b] text-sm leading-relaxed whitespace-pre-wrap mb-3">
            {message.content}
          </div>
        </div>
        
        {/* Action Buttons with Tooltips */}
        <div className="flex gap-1.5">
          <Tooltip title="پسندیدم" placement="bottom">
            <Button
              type="text"
              onClick={() => onLike?.(message.id)}
              icon={<HiThumbUp className="w-3.5 h-3.5" />}
              className={`
                !flex !items-center !justify-center !w-7 !h-7 !rounded-lg
                !transition-all !duration-200
                !p-0 !bg-transparent !border-none !shadow-none !min-w-0
                ${message.liked
                  ? '!bg-[#E7EEFF] !text-[#0039b4]'
                  : '!text-[#94a3b8] hover:!bg-[#E7EEFF] hover:!text-[#0039b4]'
                }
              `}
            />
          </Tooltip>
          <Tooltip title="نپسندیدم" placement="bottom">
            <Button
              type="text"
              onClick={() => onDislike?.(message.id)}
              icon={<HiThumbDown className="w-3.5 h-3.5" />}
              className={`
                !flex !items-center !justify-center !w-7 !h-7 !rounded-lg
                !transition-all !duration-200
                !p-0 !bg-transparent !border-none !shadow-none !min-w-0
                ${message.disliked
                  ? '!bg-[#E7EEFF] !text-[#0039b4]'
                  : '!text-[#94a3b8] hover:!bg-[#E7EEFF] hover:!text-[#0039b4]'
                }
              `}
            />
          </Tooltip>
          <Tooltip title="بروزرسانی پایگاه دانش" placement="bottom">
            <Button
              type="text"
              onClick={() => onUpdate?.(message.id)}
              icon={<HiOutlineDatabase className="w-3.5 h-3.5" />}
              className="
                !flex !items-center !justify-center !w-7 !h-7 !rounded-lg
                !text-[#94a3b8]
                hover:!bg-[#E7EEFF] hover:!text-[#0039b4]
                !transition-all !duration-200
                !p-0 !border-none !shadow-none !min-w-0
              "
            />
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
