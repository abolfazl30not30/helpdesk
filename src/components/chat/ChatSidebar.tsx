'use client';

import Image from 'next/image';
import { HiBookOpen, HiUserGroup } from 'react-icons/hi';
import { CHAT_HISTORY_MOCK, Agent } from '@/src/data/mockData';
import ChatHistoryItem from './ChatHistoryItem';
import AccountCard from '../common/AccountCard';

interface ChatSidebarProps {
  agent: Agent;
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

export default function ChatSidebar({ agent }: ChatSidebarProps) {
  const handleRename = (id: string) => {
    console.log('Rename item:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete item:', id);
  };

  const hasImage = agent.iconType in iconImages;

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
  const historyItems = CHAT_HISTORY_MOCK.filter((item) => !item.isActive);

  return (
    <div className="flex flex-col h-full">
      {/* Agent Header with Animated Gradient */}
      <div className="p-5 border-b border-white/20">
        <div className="flex flex-col items-center text-center gap-3">
          {/* Animated Gradient Container with Logo/Icon */}
          <div 
            className="relative flex items-center justify-center w-20 h-20 rounded-[42%] animate-gradient-shift overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #0039b4 0%, #1e40af 25%, #3b82f6 50%, #0039b4 75%, #1e3a8a 100%)',
              backgroundSize: '400% 400%',
            }}
          >
            {/* Inner glassmorphism layer */}
            <div className="absolute inset-1 rounded-[40%] bg-white/20 backdrop-blur-sm" />
            
            {/* Icon/Logo */}
            <div className="relative z-10">
              {hasImage ? (
                <Image
                  src={iconImages[agent.iconType]}
                  alt={agent.name}
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain drop-shadow-lg"
                />
              ) : (
                <FallbackIcon className="w-9 h-9 text-white drop-shadow-lg" />
              )}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-[#1e293b] leading-tight">
              {agent.name}
            </h3>
            <span className="inline-block text-xs text-[#0039b4] font-medium mt-1">
              {agent.category}
            </span>
          </div>
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
        {historyItems.map((item) => (
          <ChatHistoryItem
            key={item.id}
            item={item}
            onRename={handleRename}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <AccountCard />
    </div>
  );
}
