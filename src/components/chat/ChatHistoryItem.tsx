'use client';

import { useState } from 'react';
import { 
  HiDotsVertical,
  HiDocumentText,
  HiTable,
  HiPresentationChartBar,
  HiChartBar,
  HiDatabase,
  HiMail,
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
      case 'word':
        return HiDocumentText;
      case 'excel':
        return HiTable;
      case 'powerpoint':
        return HiPresentationChartBar;
      case 'powerbi':
        return HiChartBar;
      case 'access':
        return HiDatabase;
      case 'outlook':
        return HiMail;
      case 'onenote':
        return HiBookOpen;
      case 'teams':
        return HiUserGroup;
      default:
        return HiDocumentText;
    }
  };

  const IconComponent = getIcon();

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
      <div
        className={`
          flex items-center justify-center w-7 h-7 rounded-lg
          ${
            item.isActive
              ? 'bg-[#0039b4]/10'
              : 'bg-[#E7EEFF]/50'
          }
          transition-all duration-200 ease-out
        `}
      >
        <IconComponent
          className={`w-3.5 h-3.5 ${
            item.isActive ? 'text-[#0039b4]' : 'text-[#64748b]'
          }`}
        />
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
