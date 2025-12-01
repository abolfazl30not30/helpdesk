'use client';

import { HiMenu } from 'react-icons/hi';
import { Button } from 'antd';
import { useDashboardStore } from '@/src/store/dashboardStore';

export default function ChatHeader() {
  const { toggleChatSidebar } = useDashboardStore();

  return (
    <div className="lg:hidden flex items-center justify-between p-4 border-b border-[#64748b]/10 bg-white/50 backdrop-blur-sm">
      <h1 className="text-base font-bold text-[#1e293b]">گفتگو با متخصص</h1>
      <Button
        type="default"
        onClick={toggleChatSidebar}
        icon={<HiMenu className="w-5 h-5" />}
        className="
          !flex !items-center !justify-center
          !w-10 !h-10 !rounded-xl
          !bg-white !border !border-[#64748b]/20
          !text-[#64748b]
          hover:!bg-[#E7EEFF] hover:!text-[#0b2d87] hover:!border-[#0b2d87]/20
          !transition-all !duration-200
        "
        aria-label="Toggle chat sidebar"
      />
    </div>
  );
}


