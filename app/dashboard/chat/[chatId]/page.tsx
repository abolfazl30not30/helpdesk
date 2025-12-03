'use client';

import { useMemo, use } from 'react';
import dynamic from 'next/dynamic';

import Header from '@/src/components/layout/Header';
import ChatSidebar from '@/src/components/chat/ChatSidebar';
import ChatArea from '@/src/components/chat/ChatArea';
import MobileChatSidebar from '@/src/components/mobile/MobileChatSidebar';
import ChatPageSkeleton from '@/src/components/skeleton/ChatPageSkeleton';
import { mapKnowledgeBaseToAgent } from '@/src/utils/agentMapping';
import { useChatDetails } from '@/src/hooks/chats/useChats';
import { useKnowledgeBasesList } from '@/src/hooks/knowledgeBases/useKnowledgeBases';
import type { AssistantAgent } from '@/src/types/agent';
import type { ConversationMessage } from '@/src/types/chatUi';

const Aurora = dynamic(
  () => import('@/src/components/common/Aurora'),
  { ssr: false },
);

interface ChatPageProps {
  params: Promise<{ chatId: string }>;
}

export default function ChatPage({ params }: ChatPageProps) {
  const { chatId } = use(params);
  const chatIdNumber = Number(chatId);
  const isValidChatId = Number.isFinite(chatIdNumber);

  const {
    data: chatData,
    isLoading: isChatLoading,
    isError: isChatError,
    refetch,
  } = useChatDetails(isValidChatId ? chatIdNumber : null, { enabled: isValidChatId });

  const { data: knowledgeBases, isLoading: isKbLoading } = useKnowledgeBasesList();

  const auroraColors = useMemo(() => ['#dde8ff', '#b0dbfb', '#437cf9'], []);
  const isLoading = isChatLoading || isKbLoading || !isValidChatId;

  const agent: AssistantAgent | undefined = useMemo(() => {
    if (!knowledgeBases || !chatData?.knowledge_base?.id) return undefined;
    const kb = knowledgeBases.find((item) => item.id === chatData.knowledge_base?.id);
    return kb ? mapKnowledgeBaseToAgent(kb) : undefined;
  }, [chatData, knowledgeBases]);

  const initialMessages = useMemo<ConversationMessage[]>(() => {
    if (!chatData?.messages) return [];
    return chatData.messages.map((message, index) => ({
      id: `msg-${index}`,
      role: message.role === 'user' ? 'user' : 'assistant',
      content: message.content,
      timestamp: new Date(),
    }));
  }, [chatData]);

  const showError = !isLoading && (!isValidChatId || isChatError);

  if (isLoading) {
    return <ChatPageSkeleton />;
  }

  if (showError) {
    return (
      <div className="h-screen bg-[#f8fafc] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-xl font-bold text-[#1e293b]">
            {isValidChatId ? 'گفتگو یافت نشد' : 'شناسه گفتگو معتبر نیست'}
          </h1>
          <p className="text-[#64748b]">لطفاً دوباره تلاش کنید.</p>
          {isChatError && (
            <button
              type="button"
              onClick={() => refetch()}
              className="px-4 py-2 bg-[#0039b4] text-white rounded-xl"
            >
              تلاش مجدد
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!agent) {
    return <ChatPageSkeleton />;
  }

  return (
    <div className="h-screen bg-[#f8fafc] overflow-hidden relative" dir="rtl">
      <div className="h-full flex flex-col">
        {/* Aurora Background */}
        <div className="fixed inset-0 pointer-events-none z-0 rotate-180">
          <Aurora
            colorStops={auroraColors}
            blend={0.75}
            opacity={0.7}
            amplitude={1.0}
            speed={1.3}
          />
        </div>

        <div className="relative z-10 flex flex-col h-full">
          <Header />

          <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-6 overflow-hidden">
            <div className="flex gap-4 lg:gap-6 h-full">
              <aside className="hidden lg:block w-[340px] flex-shrink-0 h-full">
                <div
                  className="
                    h-full
                    bg-white/50
                    backdrop-blur-xl
                    border border-white/40
                    shadow-[0_8px_32px_rgba(0,0,0,0.06)]
                    rounded-3xl
                    overflow-hidden
                  "
                >
                  <ChatSidebar agent={agent} />
                </div>
              </aside>

              <div className="flex-1 h-full overflow-hidden">
                <div
                  className="
                    h-full
                    bg-white/50
                    backdrop-blur-xl
                    border border-white/40
                    shadow-[0_8px_32px_rgba(0,0,0,0.06)]
                    rounded-3xl
                    overflow-hidden
                  "
                >
                  <ChatArea
                    agent={agent}
                    chatId={chatIdNumber}
                    initialMessages={initialMessages}
                  />
                </div>
              </div>
            </div>
          </main>
        </div>

        <MobileChatSidebar agent={agent} />
      </div>
    </div>
  );
}

