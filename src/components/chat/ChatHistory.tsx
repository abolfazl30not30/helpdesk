'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';

import { mapKnowledgeBaseToAgent } from '@/src/utils/agentMapping';
import { useChatsList, useDeleteChat } from '@/src/hooks/chats/useChats';
import ChatHistoryItem, { type ChatHistoryEntry } from './ChatHistoryItem';
import AccountCard from '../common/AccountCard';
import { Skeleton } from '@/src/components/skeleton/Skeleton';

function ChatHistorySkeleton() {
  return (
    <div className="p-4 space-y-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="flex items-center gap-2.5">
          <Skeleton className="w-7 h-7 rounded-lg" />
          <Skeleton className="flex-1 h-4" />
        </div>
      ))}
    </div>
  );
}

export default function ChatHistory() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useChatsList({ page: 1, size: 50 });
  const deleteChatMutation = useDeleteChat();

  const historyItems = useMemo<ChatHistoryEntry[]>(() => {
    if (!data?.items) return [];
    return data.items.map((chat) => {
      const agent = chat.knowledge_base
        ? mapKnowledgeBaseToAgent(chat.knowledge_base)
        : undefined;
      return {
        id: String(chat.id),
        title: chat.name || chat.knowledge_base?.name || 'گفتگو جدید',
        agentAvatar: agent?.iconType ?? 'default',
        agentId: agent?.id ?? '0',
        isActive: false,
      };
    });
  }, [data]);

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
      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {isLoading && <ChatHistorySkeleton />}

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


