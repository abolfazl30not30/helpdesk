'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/src/components/layout/Header';
import ChatHistory from '@/src/components/chat/ChatHistory';
import AgentGrid from '@/src/components/agent/AgentGrid';
import AgentDetailsModal from '@/src/components/agent/AgentDetailsModal';
import MobileSidebar from '@/src/components/mobile/MobileSidebar';

const Aurora = dynamic(
  () => import('@/src/components/common/Aurora'),
  { ssr: false }
);

export default function Dashboard() {
  // Memoize to prevent re-renders
  const auroraColors = useMemo(() => ['#dde8ff', '#b0dbfb', '#437cf9'], []);

  return (
    <div className="h-screen bg-[#f8fafc] overflow-hidden relative flex flex-col" dir="rtl">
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
        <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-4 overflow-hidden">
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
  );
}
