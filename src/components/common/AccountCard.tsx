'use client';

import { HiUser, HiDotsVertical } from 'react-icons/hi';
import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';

export default function AccountCard() {
  const menuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: 'پروفایل',
    },
    {
      key: 'settings',
      label: 'تنظیمات',
    },
    {
      key: 'logout',
      label: 'خروج',
      danger: true,
    },
  ];

  return (
    <div className="p-2 border-t border-[#64748b]/10">
      <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#E7EEFF]/30 hover:bg-[#E7EEFF]/60 transition-all duration-300 ease-in-out cursor-pointer">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0b2d87]/10">
          <HiUser className="w-4 h-4 text-[#0b2d87]" />
        </div>

        <div className="flex-1 text-right leading-tight">
          <p className="text-xs font-medium text-[#1e293b]">محمد صادق</p>
          <p className="text-[10px] text-[#64748b]">دربارهٔ محیط زیست</p>
        </div>

        <Dropdown
          menu={{ items: menuItems }}
          trigger={['click']}
          placement="topRight"
        >
          <Button
            type="text"
            icon={<HiDotsVertical className="w-3.5 h-3.5 text-[#64748b]" />}
            className="!p-1 !rounded-lg hover:!bg-[#E7EEFF] !transition-all !duration-300 !ease-in-out !bg-transparent !border-none !shadow-none !h-auto !w-auto"
            onClick={(e) => e.stopPropagation()}
          />
        </Dropdown>
      </div>
    </div>
  );
}


