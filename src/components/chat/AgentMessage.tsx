'use client';

import { useState } from 'react';
import { HiThumbUp, HiThumbDown, HiRefresh, HiFolder, HiBriefcase, HiLightningBolt } from 'react-icons/hi';
import { Button } from 'antd';
import { ChatMessage, Agent } from '@/src/data/mockData';

interface AgentMessageProps {
  message: ChatMessage;
  agent: Agent;
  onLike?: (messageId: string) => void;
  onDislike?: (messageId: string) => void;
  onUpdate?: (messageId: string) => void;
}

export default function AgentMessage({ message, agent, onLike, onDislike, onUpdate }: AgentMessageProps) {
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

  const getIcon = () => {
    switch (agent.iconType) {
      case 'folder':
        return HiFolder;
      case 'briefcase':
        return HiBriefcase;
      case 'ai':
        return HiLightningBolt;
      default:
        return HiFolder;
    }
  };

  const IconComponent = getIcon();

  return (
    <div className="flex justify-start mb-4 animate-fade-in">
      <div className="flex gap-3 max-w-[75%] lg:max-w-[60%]">
        <div className="flex-1">
          <div
            className="relative group"
            onMouseEnter={() => setShowTime(true)}
            onMouseLeave={() => setShowTime(false)}
          >
            <div className="text-[#1e293b] text-sm leading-relaxed whitespace-pre-wrap mb-2">
              {message.content}
            </div>
            {showTime && (
              <div className="absolute -bottom-7 right-0 text-xs text-[#64748b] animate-fade-in">
                {formatTime(message.timestamp)}
              </div>
            )}
          </div>
          <div className="flex gap-2 mt-5">
            <Button
              type="text"
              onClick={() => onLike?.(message.id)}
              icon={<HiThumbUp className="w-4 h-4" />}
              className={`
                !flex !items-center !justify-center !w-8 !h-8 !rounded-lg
                !transition-all !duration-200
                !p-0 !bg-transparent !border-none !shadow-none
                ${message.liked
                  ? '!bg-[#E7EEFF] !text-[#0b2d87]'
                  : '!bg-[#f8fafc] !text-[#64748b] hover:!bg-[#E7EEFF] hover:!text-[#0b2d87]'
                }
              `}
              aria-label="Like"
            />
            <Button
              type="text"
              onClick={() => onDislike?.(message.id)}
              icon={<HiThumbDown className="w-4 h-4" />}
              className={`
                !flex !items-center !justify-center !w-8 !h-8 !rounded-lg
                !transition-all !duration-200
                !p-0 !bg-transparent !border-none !shadow-none
                ${message.disliked
                  ? '!bg-[#E7EEFF] !text-[#0b2d87]'
                  : '!bg-[#f8fafc] !text-[#64748b] hover:!bg-[#E7EEFF] hover:!text-[#0b2d87]'
                }
              `}
              aria-label="Dislike"
            />
            <Button
              type="text"
              onClick={() => onUpdate?.(message.id)}
              icon={<HiRefresh className="w-4 h-4" />}
              className="
                !flex !items-center !justify-center !w-8 !h-8 !rounded-lg
                !bg-[#f8fafc] !text-[#64748b]
                hover:!bg-[#E7EEFF] hover:!text-[#0b2d87]
                !transition-all !duration-200
                !p-0 !border-none !shadow-none
              "
              aria-label="Update"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


