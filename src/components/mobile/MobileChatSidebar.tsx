'use client';

import { useRouter } from 'next/navigation';
import { HiX, HiArrowRight } from 'react-icons/hi';
import { useDashboardStore } from '@/src/store/dashboardStore';
import type { AssistantAgent } from '@/src/types/agent';
import ChatSidebar from '../chat/ChatSidebar';

interface MobileChatSidebarProps {
  agent: AssistantAgent;
}

export default function MobileChatSidebar({ agent }: MobileChatSidebarProps) {
  const router = useRouter();
  const { isChatSidebarOpen, closeChatSidebar } = useDashboardStore();

  const handleBack = () => {
    closeChatSidebar();
    router.push('/dashboard');
  };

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
        {/* Header with Back and Close buttons */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[#64748b] hover:text-[#0039b4] hover:bg-[#E7EEFF]/50 transition-all duration-200"
          >
            <HiArrowRight className="w-4 h-4" />
            <span className="text-sm font-medium">بازگشت</span>
          </button>

          {/* Close Button */}
          <button
            onClick={closeChatSidebar}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#f1f5f9] text-[#64748b] hover:text-[#0039b4] hover:bg-[#E7EEFF] transition-all duration-200"
            aria-label="Close sidebar"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="h-full pt-20">
          <ChatSidebar agent={agent} />
        </div>
      </div>
    </>
  );
}
