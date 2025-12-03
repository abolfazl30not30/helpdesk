'use client';

import { Skeleton, SkeletonSquircle, SkeletonCircle } from './Skeleton';
import { HeaderSkeleton } from './DashboardSkeleton';

// Chat sidebar skeleton
function ChatSidebarSkeleton() {
  return (
    <div className="h-full bg-white/50 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-3xl overflow-hidden">
      <div className="flex flex-col h-full">
        {/* Agent Header */}
        <div className="p-5 border-b border-white/20">
          <div className="flex flex-col items-center text-center gap-3">
            {/* Agent icon with animated gradient placeholder */}
            <SkeletonSquircle className="w-20 h-20" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32 mx-auto" />
              <Skeleton className="h-3 w-20 mx-auto" />
            </div>
          </div>
        </div>

        {/* Chat history items */}
        <div className="flex-1 p-3 space-y-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i}
              className="flex items-center gap-2.5 py-2 px-2.5"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <Skeleton className="w-7 h-7 rounded-lg flex-shrink-0" />
              <Skeleton className="flex-1 h-4" />
            </div>
          ))}
        </div>

        {/* Account card */}
        <div className="p-4 border-t border-white/20">
          <div className="flex items-center gap-3">
            <SkeletonCircle className="w-10 h-10 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Welcome message skeleton
function WelcomeMessageSkeleton() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-4">
      {/* Welcome Text */}
      <div className="mb-10 space-y-3">
        <Skeleton className="h-7 w-64 mx-auto" />
        <Skeleton className="h-4 w-80 mx-auto" />
        <Skeleton className="h-4 w-72 mx-auto" />
      </div>

      {/* Suggested Prompts */}
      <div className="w-full max-w-xl">
        <Skeleton className="h-3 w-40 mx-auto mb-4" />
        <div className="space-y-2.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div 
              key={i}
              className="flex items-center gap-3 px-4 py-3.5 bg-[#E7EEFF]/20 rounded-xl border border-[#0039b4]/5"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <Skeleton className="w-8 h-8 rounded-lg flex-shrink-0" />
              <Skeleton className="flex-1 h-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Chat area skeleton
function ChatAreaSkeleton() {
  return (
    <div className="h-full bg-white/50 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-3xl overflow-hidden">
      <div className="w-full h-full flex flex-col">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-center p-3 border-b border-white/20 bg-white/30">
          <Skeleton className="h-4 w-28" />
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-hidden px-9 lg:px-12 py-6">
          <div className="max-w-3xl mx-auto h-full">
            <WelcomeMessageSkeleton />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-white/20 px-9 lg:px-12 py-4 bg-white/30">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3">
              <Skeleton className="flex-1 h-12 rounded-xl" />
              <Skeleton className="w-12 h-12 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Full chat page skeleton
export default function ChatPageSkeleton() {
  return (
    <div className="h-screen bg-[#f8fafc] overflow-hidden relative flex flex-col" dir="rtl">
      {/* Aurora background placeholder */}
      <div className="fixed inset-0 pointer-events-none z-0 rotate-180">
        <div className="w-full h-full bg-gradient-to-t from-[#E7EEFF]/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <HeaderSkeleton />

        <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-4 overflow-hidden">
          <div className="flex gap-4 lg:gap-6 h-full">
            {/* Sidebar */}
            <aside className="hidden lg:block w-[340px] flex-shrink-0 h-full">
              <ChatSidebarSkeleton />
            </aside>

            {/* Chat Area */}
            <div className="flex-1 h-full overflow-hidden">
              <ChatAreaSkeleton />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

