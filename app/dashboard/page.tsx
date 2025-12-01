'use client';

import { useMemo, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/src/components/layout/Header';
import ChatHistory from '@/src/components/chat/ChatHistory';
import AgentGrid from '@/src/components/agent/AgentGrid';
import AgentDetailsModal from '@/src/components/agent/AgentDetailsModal';
import MobileSidebar from '@/src/components/mobile/MobileSidebar';
import DashboardSkeleton from '@/src/components/skeleton/DashboardSkeleton';

const Aurora = dynamic(
  () => import('@/src/components/common/Aurora'),
  { ssr: false }
);

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  
  // Memoize to prevent re-renders
  const auroraColors = useMemo(() => ['#dde8ff', '#b0dbfb', '#437cf9'], []);

  // Smooth crossfade transition
  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
      // Small delay before showing content for smooth crossfade
      setTimeout(() => setShowContent(true), 50);
    }, 1200);
    return () => clearTimeout(loadTimer);
  }, []);

  return (
    <div className="h-screen bg-[#f8fafc] overflow-hidden relative" dir="rtl">
      {/* Skeleton Layer */}
      <div 
        className={`
          absolute inset-0 z-20
          transition-opacity duration-500 ease-out
          ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
      >
        <DashboardSkeleton />
      </div>

      {/* Content Layer */}
      <div 
        className={`
          h-full flex flex-col
          transition-all duration-600 ease-out
          ${showContent ? 'opacity-100' : 'opacity-0'}
        `}
        style={{ 
          transitionDuration: '600ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        {/* Aurora Background Animation - Rotated 180deg to appear at bottom */}
        <div className="fixed inset-0 pointer-events-none z-0 rotate-180">
          <Aurora
            colorStops={auroraColors}
            blend={0.75}
            opacity={0.7}
            amplitude={1.0}
            speed={1.3}
          />
        </div>

        {/* Content Layer - Full height flex column */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Header - Fixed height */}
          <Header />

          {/* Main Content - Fills remaining space */}
          <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-6 overflow-hidden">
            <div className="flex gap-4 lg:gap-6 h-full">
              {/* Sidebar - Chat History */}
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
                  <ChatHistory />
                </div>
              </aside>

              {/* Main Content - Agent Grid */}
              <div className="flex-1 h-full overflow-hidden">
                <div
                  className="
                    h-full
                    bg-white/50
                    backdrop-blur-xl
                    border border-white/40
                    shadow-[0_8px_32px_rgba(0,0,0,0.06)]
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
        </div>

        <MobileSidebar />
        <AgentDetailsModal />
      </div>
    </div>
  );
}
