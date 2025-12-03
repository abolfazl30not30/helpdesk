'use client';

import type { AssistantAgent } from '@/src/types/agent';

interface TypingIndicatorProps {
  agent: AssistantAgent;
}

export default function TypingIndicator({ agent }: TypingIndicatorProps) {
  void agent;

  return (
    <div className="flex justify-start mb-4 animate-fade-in">
      <div className="flex items-center gap-1 px-4 py-3 bg-[#f8fafc] rounded-2xl max-w-[75%] lg:max-w-[60%]">
        <div className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce-dot" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce-dot" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce-dot" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}


