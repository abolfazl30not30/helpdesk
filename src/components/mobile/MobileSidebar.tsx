'use client';

import { useEffect } from 'react';
import { HiX } from 'react-icons/hi';
import { Button } from 'antd';
import { useDashboardStore } from '@/src/store/dashboardStore';
import ChatHistory from '../chat/ChatHistory';

export default function MobileSidebar() {
  const { isSidebarOpen, closeSidebar } = useDashboardStore();

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen]);

  return (
    <>
      <aside
        className={`
          fixed inset-0 z-50
          bg-white
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="relative h-full flex flex-col">
          <div className="flex items-center justify-end p-6 border-b border-[#64748b]/10">
            <Button
              type="text"
              onClick={closeSidebar}
              icon={<HiX className="w-6 h-6 text-[#1e293b]" />}
              className="!p-2 !rounded-lg hover:!bg-[#E7EEFF] !transition-all !duration-300 !ease-in-out !bg-transparent !border-none !shadow-none !h-auto !w-auto"
              aria-label="Close sidebar"
            />
          </div>

          <div className="flex-1 overflow-hidden">
            <ChatHistory />
          </div>
        </div>
      </aside>
    </>
  );
}


