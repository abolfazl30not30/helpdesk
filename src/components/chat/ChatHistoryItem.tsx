'use client';

import { useState } from 'react';
import { HiGlobe, HiUser, HiDotsVertical, HiFolder, HiBriefcase, HiLightningBolt, HiChat, HiDocument } from 'react-icons/hi';
import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import type { ChatHistoryItem as ChatHistoryItemType } from '@/src/data/mockData';

interface ChatHistoryItemProps {
  item: ChatHistoryItemType;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}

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

  const getIcon = () => {
    switch (item.agentAvatar) {
      case 'user':
        return HiUser;
      case 'folder':
        return HiFolder;
      case 'briefcase':
        return HiBriefcase;
      case 'ai':
        return HiLightningBolt;
      case 'chat':
        return HiChat;
      case 'document':
        return HiDocument;
      case 'globe':
      default:
        return HiGlobe;
    }
  };

  const IconComponent = getIcon();

  return (
    <div
      className={`
        group flex items-center gap-3 p-3 rounded-2xl
        transition-all duration-300 ease-in-out
        ${item.isActive ? 'bg-white shadow-sm' : 'hover:bg-[#E7EEFF]/40'}
        cursor-pointer
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          flex items-center justify-center w-10 h-10 rounded-full
          ${
            item.isActive
              ? 'bg-[#0b2d87]/10'
              : 'bg-[#E7EEFF]/40'
          }
          transition-all duration-300 ease-in-out
        `}
      >
        <IconComponent
          className={`w-5 h-5 ${
            item.isActive ? 'text-[#0b2d87]' : 'text-[#64748b]'
          }`}
        />
      </div>

      <p className="flex-1 text-sm text-[#1e293b] text-right line-clamp-2">
        {item.title}
      </p>

      <Dropdown
        menu={{ items: menuItems }}
        trigger={['click']}
        placement="bottomRight"
      >
        <Button
          type="text"
          icon={<HiDotsVertical className="w-4 h-4 text-[#64748b]" />}
          className={`
            !p-1.5 !rounded-lg !transition-all !duration-300 !ease-in-out
            ${isHovered ? '!opacity-100' : '!opacity-0'}
            hover:!bg-[#E7EEFF]
            !bg-transparent !border-none !shadow-none
            !h-auto !w-auto
          `}
          onClick={(e) => e.stopPropagation()}
        />
      </Dropdown>
    </div>
  );
}


