'use client';

import { Skeleton, SkeletonSquircle, SkeletonText, SkeletonCircle } from './Skeleton';

// Header skeleton
export function HeaderSkeleton() {
  return (
    <header className="w-full py-2.5 px-4 sm:px-6 lg:px-12 border-b border-[#64748b]/10 flex-shrink-0">
      <div className="max-w-[1600px] mx-auto flex items-center gap-3">
        {/* Hamburger placeholder - mobile only */}
        <Skeleton className="lg:hidden w-8 h-8" />
        {/* Title placeholder */}
        <Skeleton className="flex-1 h-5 max-w-xs ml-auto" />
      </div>
    </header>
  );
}

// Chat history item skeleton
function ChatHistoryItemSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div 
      className="flex items-center gap-2.5 py-2 px-2.5"
      style={{ animationDelay: `${delay}s` }}
    >
      <Skeleton className="w-7 h-7 rounded-lg flex-shrink-0" />
      <Skeleton className="flex-1 h-4" />
    </div>
  );
}

// Sidebar skeleton
export function SidebarSkeleton() {
  return (
    <div className="h-full bg-white/50 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-3xl overflow-hidden">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-5 border-b border-white/20">
          <div className="flex items-center gap-3">
            <SkeletonCircle className="w-10 h-10 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </div>

        {/* Chat history items */}
        <div className="flex-1 p-3 space-y-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <ChatHistoryItemSkeleton key={i} delay={i * 0.1} />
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

// Agent card skeleton
function AgentCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div 
      className="w-full flex flex-col items-center justify-center py-4 sm:py-6"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Squircle icon */}
      <SkeletonSquircle className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 mb-3 sm:mb-4" />
      {/* Name */}
      <Skeleton className="h-4 w-24 sm:w-28" />
    </div>
  );
}

// Agent grid skeleton
export function AgentGridSkeleton() {
  return (
    <div className="h-full bg-white/50 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-3xl overflow-hidden">
      <div className="w-full h-full flex flex-col">
        {/* Header Section */}
        <div className="px-4 sm:px-6 lg:px-8 pt-5 pb-3">
          {/* Title */}
          <Skeleton className="h-5 w-28 mb-3" />
          
          {/* Search Bar */}
          <div className="w-full max-w-[640px] mx-auto">
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        </div>

        {/* Agent Cards Grid */}
        <div className="flex-1 overflow-hidden px-4 sm:px-6 lg:px-8 pt-3 pb-6">
          <div className="flex flex-col items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-2 sm:gap-x-3 lg:gap-x-4 gap-y-1 sm:gap-y-2 justify-items-center w-full max-w-[640px]">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="w-full flex justify-center">
                  <AgentCardSkeleton delay={i * 0.1} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Full dashboard skeleton
export default function DashboardSkeleton() {
  return (
    <div className="h-screen bg-[#f8fafc] overflow-hidden relative flex flex-col" dir="rtl">
      {/* Aurora background placeholder - subtle gradient */}
      <div className="fixed inset-0 pointer-events-none z-0 rotate-180">
        <div className="w-full h-full bg-gradient-to-t from-[#E7EEFF]/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <HeaderSkeleton />

        <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-4 overflow-hidden">
          <div className="flex gap-4 lg:gap-6 h-full">
            {/* Sidebar */}
            <aside className="hidden lg:block w-[340px] flex-shrink-0 h-full">
              <SidebarSkeleton />
            </aside>

            {/* Agent Grid */}
            <div className="flex-1 h-full overflow-hidden">
              <AgentGridSkeleton />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

