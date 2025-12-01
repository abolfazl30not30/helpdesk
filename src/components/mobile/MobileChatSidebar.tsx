'use client';

import { HiX } from 'react-icons/hi';
import { useDashboardStore } from '@/src/store/dashboardStore';
import { Agent } from '@/src/data/mockData';
import ChatSidebar from '../chat/ChatSidebar';

interface MobileChatSidebarProps {
  agent: Agent;
}

export default function MobileChatSidebar({ agent }: MobileChatSidebarProps) {
  const { isChatSidebarOpen, closeChatSidebar } = useDashboardStore();

  return (
    <>
      {/* Backdrop */}
      {isChatSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeChatSidebar}
        />
      )}

      {/* Fullscreen Sidebar */}
      <div
        className={`
          fixed inset-0 z-50
          bg-white/95 backdrop-blur-xl
          transition-transform duration-300 ease-out
          lg:hidden
          ${isChatSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Close Button */}
        <div className="absolute top-4 left-4 z-10">
          <button
            onClick={closeChatSidebar}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#f1f5f9] text-[#64748b] hover:text-[#0039b4] hover:bg-[#E7EEFF] transition-all duration-200"
            aria-label="Close sidebar"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="h-full pt-16">
          <ChatSidebar agent={agent} />
        </div>
      </div>
    </>
  );
}
