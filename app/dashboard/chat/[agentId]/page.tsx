'use client';

import Header from '@/src/components/layout/Header';
import ChatSidebar from '@/src/components/chat/ChatSidebar';
import ChatArea from '@/src/components/chat/ChatArea';
import MobileChatSidebar from '@/src/components/mobile/MobileChatSidebar';
import { AGENTS_MOCK, MOCK_CHAT_CONVERSATIONS } from '@/src/data/mockData';

interface ChatPageProps {
  params: { agentId: string };
}

export default function ChatPage({ params }: ChatPageProps) {
  const { agentId } = params;

  const agent = AGENTS_MOCK.find((a) => a.id === agentId);
  const conversation = MOCK_CHAT_CONVERSATIONS.find((c) => c.agentId === agentId);

  if (!agent) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold text-[#1e293b] mb-2">متخصص یافت نشد</h1>
          <p className="text-[#64748b]">متخصص مورد نظر وجود ندارد</p>
        </div>
      </div>
    );
  }

  const initialMessages = conversation?.messages || [];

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
              <ChatSidebar agent={agent} />
            </div>
          </aside>

          <div className="flex-1 overflow-hidden">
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
              <ChatArea agent={agent} initialMessages={initialMessages} />
            </div>
          </div>
        </div>
      </main>

      <MobileChatSidebar agent={agent} />
    </div>
  );
}
