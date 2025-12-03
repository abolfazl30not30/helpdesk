'use client';

import Image from 'next/image';

import type { AssistantAgent } from '@/src/types/agent';
import ChatHistoryItem, { type ChatHistoryEntry } from './ChatHistoryItem';
import AccountCard from '../common/AccountCard';
import { useChatsList, useDeleteChat } from '@/src/hooks/chats/useChats';
import { mapKnowledgeBaseToAgent, AGENT_ICON_PATHS } from '@/src/utils/agentMapping';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/src/components/skeleton/Skeleton';

interface ChatSidebarProps {
  agent: AssistantAgent;
}

export default function ChatSidebar({ agent }: ChatSidebarProps) {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useChatsList({ page: 1, size: 50 });
  const deleteChatMutation = useDeleteChat();

  const historyItems: ChatHistoryEntry[] =
    data?.items.map((chat) => {
      const mappedAgent = chat.knowledge_base
        ? mapKnowledgeBaseToAgent(chat.knowledge_base)
        : undefined;
      return {
        id: String(chat.id),
        title: chat.name || chat.knowledge_base?.name || 'گفتگو جدید',
        agentAvatar: mappedAgent?.iconType ?? 'default',
        agentId: mappedAgent?.id ?? '0',
        isActive: false,
      };
    }) ?? [];

  const handleDelete = async (id: string) => {
    try {
      await deleteChatMutation.mutateAsync(Number(id));
    } catch {
      // toast handled in hook
    }
  };

  const handleSelect = (id: string) => {
    router.push(`/dashboard/chat/${id}`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-white/20">
        <div className="flex flex-col items-center text-center gap-3">
          <div
            className="relative flex items-center justify-center w-20 h-20 rounded-[42%] animate-gradient-shift overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, #0039b4 0%, #1e40af 25%, #3b82f6 50%, #0039b4 75%, #1e3a8a 100%)',
              backgroundSize: '400% 400%',
            }}
          >
            <div className="absolute inset-1 rounded-[40%] bg-white/20 backdrop-blur-sm" />

            <div className="relative z-10">
              <Image
                src={AGENT_ICON_PATHS[agent.iconType] ?? AGENT_ICON_PATHS.default}
                alt={agent.name}
                width={40}
                height={40}
                className="w-10 h-10 object-contain drop-shadow-lg"
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#1e293b] leading-tight">{agent.name}</h3>
            <span className="inline-block text-xs text-[#0039b4] font-medium mt-1">
              دستیار هوشمند
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
        {isLoading && (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <Skeleton className="w-7 h-7 rounded-lg" />
                <Skeleton className="flex-1 h-4" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && isError && (
          <div className="text-center text-sm text-[#475569] space-y-2">
            <p>بارگذاری لیست گفتگوها با خطا مواجه شد.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="text-[#0039b4] hover:text-[#002a80]"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {!isLoading && !isError && historyItems.length === 0 && (
          <div className="text-center text-sm text-[#475569]">گفتگویی ثبت نشده است.</div>
        )}

        {!isLoading &&
          !isError &&
          historyItems.map((item) => (
            <ChatHistoryItem
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onSelect={handleSelect}
            />
          ))}
      </div>

      <AccountCard />
    </div>
  );
}
