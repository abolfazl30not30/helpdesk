'use client';

import { CHAT_HISTORY_MOCK } from '@/src/data/mockData';
import ChatHistoryItem from './ChatHistoryItem';
import AccountCard from '../common/AccountCard';

export default function ChatHistory() {
  const handleRename = (id: string) => {
    console.log('Rename item:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete item:', id);
  };

  const historyItems = CHAT_HISTORY_MOCK.filter((item) => !item.isActive);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {historyItems.map((item) => (
          <ChatHistoryItem
            key={item.id}
            item={item}
            onRename={handleRename}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <AccountCard />
    </div>
  );
}


