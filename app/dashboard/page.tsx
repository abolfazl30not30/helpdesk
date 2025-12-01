'use client';

import Header from '@/src/components/layout/Header';
import ChatHistory from '@/src/components/chat/ChatHistory';
import AgentGrid from '@/src/components/agent/AgentGrid';
import AgentDetailsModal from '@/src/components/agent/AgentDetailsModal';
import MobileSidebar from '@/src/components/mobile/MobileSidebar';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f8fafc] overflow-hidden" dir="rtl">
      <Header />

      <main className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-12">
        <div className="flex gap-6 h-[calc(100vh-120px)]">
          <aside className="hidden lg:block w-[340px] flex-shrink-0">
            <div
              className="
                h-full
                bg-white/70
                backdrop-blur-md
                border border-[#64748b]/10
                shadow-[0_8px_30px_rgb(0,0,0,0.04)]
                rounded-3xl
                overflow-hidden
              "
            >
              <ChatHistory />
            </div>
          </aside>

          <div className="flex-1 overflow-auto">
            <div
              className="
                h-full min-h-full
                bg-white/70
                backdrop-blur-md
                border border-[#64748b]/10
                shadow-[0_8px_30px_rgb(0,0,0,0.04)]
                rounded-3xl
                overflow-auto
                custom-scrollbar
              "
            >
              <AgentGrid />
            </div>
          </div>
        </div>
      </main>

      <MobileSidebar />
      <AgentDetailsModal />
    </div>
  );
}
