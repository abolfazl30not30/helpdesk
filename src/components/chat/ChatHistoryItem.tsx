'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  HiDotsVertical,
  HiBookOpen,
  HiUserGroup
} from 'react-icons/hi';
import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import type { ChatHistoryItem as ChatHistoryItemType } from '@/src/data/mockData';

interface ChatHistoryItemProps {
  item: ChatHistoryItemType;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}

// Map icon types to image paths
const iconImages: Record<string, string> = {
  word: '/agent-icon/word.png',
  powerpoint: '/agent-icon/powerpoint.png',
  powerbi: '/agent-icon/Power-BI.png',
  access: '/agent-icon/access.png',
  excel: '/agent-icon/excel.png',
  outlook: '/agent-icon/outlook.png',
};

export default function ChatHistoryItem({
  item,
  onRename,
  onDelete,
}: ChatHistoryItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const menuItems: MenuProps['items'] = [
    {
      key: 'rename',
      label: 'تغییر نام',
      onClick: () => onRename(item.id),
    },
    {
      key: 'delete',
      label: 'حذف آیتم',
      onClick: () => onDelete(item.id),
      danger: true,
    },
  ];

  const hasImage = item.agentAvatar in iconImages;

  // Fallback icons for agents without custom logos
  const getFallbackIcon = () => {
    switch (item.agentAvatar) {
      case 'onenote':
        return HiBookOpen;
      case 'teams':
        return HiUserGroup;
      default:
        return HiBookOpen;
    }
  };

  const FallbackIcon = getFallbackIcon();

  return (
    <div
      className={`
        group flex items-center gap-2.5 py-2 px-2.5 rounded-xl
        transition-all duration-200 ease-out
        ${item.isActive ? 'bg-white/80 shadow-sm' : 'hover:bg-[#E7EEFF]/30'}
        cursor-pointer
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Agent Icon - Monochrome */}
      <div
        className={`
          flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0
          ${item.isActive ? 'bg-[#0039b4]/10' : 'bg-[#E7EEFF]/50'}
          transition-all duration-200 ease-out
        `}
      >
        {hasImage ? (
          <Image
            src={iconImages[item.agentAvatar]}
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain monochrome-blue"
          />
        ) : (
          <FallbackIcon
            className={`w-3.5 h-3.5 ${
              item.isActive ? 'text-[#0039b4]' : 'text-[#64748b]'
            }`}
          />
        )}
      </div>

      <p className="flex-1 text-[13px] text-[#334155] text-right truncate leading-tight">
        {item.title}
      </p>

      <Dropdown
        menu={{ items: menuItems }}
        trigger={['click']}
        placement="bottomRight"
      >
        <Button
          type="text"
          icon={<HiDotsVertical className="w-3.5 h-3.5 text-[#94a3b8]" />}
          className={`
            !p-1 !rounded-md !transition-all !duration-200 !ease-out
            ${isHovered ? '!opacity-100' : '!opacity-0'}
            hover:!bg-[#E7EEFF]/50
            !bg-transparent !border-none !shadow-none
            !h-auto !w-auto !min-w-0
          `}
          onClick={(e) => e.stopPropagation()}
        />
      </Dropdown>
    </div>
  );
}
