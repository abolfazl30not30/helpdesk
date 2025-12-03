'use client';

import { HiUser, HiDotsVertical } from 'react-icons/hi';
import { Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';

import { useAuthStore } from '@/src/store/authStore';
import { useLogout } from '@/src/hooks/users/useAuth';

export default function AccountCard() {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const fullName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(' ')
    .trim();
  const displayName = fullName || user?.phonenumber || 'کاربر مهمان';
  const secondaryText = user?.phonenumber && fullName ? user.phonenumber : 'پروفایل کاربری';

  const menuItems: MenuProps['items'] = [
    {
      key: 'logout',
      label: 'خروج از حساب',
      danger: true,
      onClick: () => logout.mutate(),
      disabled: logout.isPending,
    },
  ];

  return (
    <div className="p-2 border-t border-[#64748b]/10">
      <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#E7EEFF]/30 hover:bg-[#E7EEFF]/60 transition-all duration-300 ease-in-out">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0b2d87]/10">
          <HiUser className="w-4 h-4 text-[#0b2d87]" />
        </div>

        <div className="flex-1 text-right leading-tight">
          <p className="text-xs font-medium text-[#1e293b]">{displayName}</p>
          <p className="text-[10px] text-[#64748b]">{secondaryText}</p>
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
            loading={logout.isPending}
          />
        </Dropdown>
      </div>
    </div>
  );
}


