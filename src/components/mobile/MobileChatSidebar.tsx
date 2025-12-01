'use client';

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
      {isChatSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeChatSidebar}
        />
      )}

      <div
        className={`
          fixed top-0 right-0 bottom-0 z-50
          w-[85%] max-w-[340px]
          bg-white/95 backdrop-blur-md
          shadow-2xl
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${isChatSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <ChatSidebar agent={agent} />
      </div>
    </>
  );
}


