'use client';

import { HiFolder, HiBriefcase, HiLightningBolt } from 'react-icons/hi';
import { CHAT_HISTORY_MOCK, Agent } from '@/src/data/mockData';
import ChatHistoryItem from './ChatHistoryItem';
import AccountCard from '../common/AccountCard';

interface ChatSidebarProps {
  agent: Agent;
}

export default function ChatSidebar({ agent }: ChatSidebarProps) {
  const handleRename = (id: string) => {
    console.log('Rename item:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete item:', id);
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
  const historyItems = CHAT_HISTORY_MOCK.filter((item) => !item.isActive);

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-[#64748b]/10">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#E7EEFF] to-[#b8d4ff] shadow-sm">
            <IconComponent className="w-9 h-9 text-[#0b2d87]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1e293b] leading-tight">
              {agent.name}
            </h3>
            <span className="inline-block text-xs text-[#0b2d87] font-medium mt-1">
              {agent.category}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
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


