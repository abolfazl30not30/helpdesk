'use client';

import { HiMenu } from 'react-icons/hi';
import { Button } from 'antd';
import { useDashboardStore } from '@/src/store/dashboardStore';

export default function Header() {
  const { toggleSidebar } = useDashboardStore();

  return (
    <header className="w-full py-3 px-6 lg:px-12 border-b border-[#64748b]/10 mb-6">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        <Button
          type="text"
          onClick={toggleSidebar}
          icon={<HiMenu className="w-6 h-6" />}
          className="!lg:hidden !text-[#1e293b] hover:!text-[#0b2d87] !transition-colors !duration-300 !ease-in-out !p-2 !bg-transparent !border-none !shadow-none !h-auto !w-auto"
          aria-label="Toggle sidebar"
        />

        <h1 className="text-lg text-[#1e293b] text-right flex-1">
          راهنمای هوشمند سازمان{' '}
          <span className="font-bold">پتروشیمی مارون</span>
        </h1>
      </div>
    </header>
  );
}


