'use client';

import { useState } from 'react';
import Image from 'next/image';
import { HiDotsVertical } from 'react-icons/hi';
import { Dropdown, Button, Modal } from 'antd';
import type { MenuProps } from 'antd';
import type { AgentIcon } from '@/src/types/agent';
import { AGENT_ICON_PATHS } from '@/src/utils/agentMapping';

export type ChatHistoryEntry = {
  id: string;
  title: string;
  agentAvatar: AgentIcon;
  agentId: string;
  isActive?: boolean;
};

interface ChatHistoryItemProps {
  item: ChatHistoryEntry;
  onRename?: (id: string) => void;
  onDelete?: (id: string) => void;
  onSelect?: (id: string) => void;
}

export default function ChatHistoryItem({
  item,
  onRename,
  onDelete,
  onSelect,
}: ChatHistoryItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleDelete = () => {
    setIsConfirmOpen(false);
    onDelete?.(item.id);
  };

  const handleDropdownClick: MenuProps['onClick'] = ({ key, domEvent }) => {
    domEvent.stopPropagation();
    if (key === 'delete') {
      if (!onDelete) return;
      setIsConfirmOpen(true);
      return;
    }
    if (key === 'rename') {
      onRename?.(item.id);
    }
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'rename',
      label: 'تغییر نام',
      onClick: () => onRename?.(item.id),
      disabled: !onRename,
    },
    {
      key: 'delete',
      label: 'حذف آیتم',
      danger: true,
      disabled: !onDelete,
    },
  ];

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
      onClick={() => onSelect?.(item.id)}
    >
      {/* Agent Icon - Monochrome */}
      <div
        className={`
          flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0
          ${item.isActive ? 'bg-[#0039b4]/10' : 'bg-[#E7EEFF]/50'}
          transition-all duration-200 ease-out
        `}
      >
        <Image
          src={AGENT_ICON_PATHS[item.agentAvatar] ?? AGENT_ICON_PATHS.default}
          alt=""
          width={16}
          height={16}
          className="w-4 h-4 object-contain"
        />
      </div>

      <p className="flex-1 text-[13px] text-[#334155] text-right truncate leading-tight">
        {item.title}
      </p>

      <Dropdown
        menu={{ items: menuItems, onClick: handleDropdownClick }}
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
          `}onClick={(e) => e.stopPropagation()}
        />
      </Dropdown>

      <Modal
        open={isConfirmOpen}
        onCancel={(event) => {
          event.stopPropagation();
          setIsConfirmOpen(false);
        }}
        onOk={(event) => {
          event.stopPropagation();
          handleDelete();
        }}
        okText="بله، حذف شود"
        cancelText="انصراف"
        cancelButtonProps={{ danger: false }}
        okButtonProps={{ danger: true }}
        centered
      >
        <p className="text-sm text-[#1e293b]">آیا از حذف این گفتگو اطمینان دارید؟</p>
      </Modal>
    </div>
  );
}
