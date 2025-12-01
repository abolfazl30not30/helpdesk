'use client';

import { useRouter, usePathname } from 'next/navigation';
import { HiMenuAlt2, HiArrowRight } from 'react-icons/hi';
import { useDashboardStore } from '@/src/store/dashboardStore';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { toggleSidebar, toggleChatSidebar } = useDashboardStore();

  // Check if we're on a chat page
  const isChatPage = pathname?.includes('/chat/');

  return (
    <header className="w-full py-2.5 px-4 sm:px-6 lg:px-12 border-b border-[#64748b]/10 flex-shrink-0">
      <div className="max-w-[1600px] mx-auto flex items-center gap-3">
        {/* Back Button - Only on chat pages */}
        {isChatPage && (
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[#64748b] hover:text-[#0039b4] hover:bg-[#E7EEFF]/50 transition-all duration-200"
          >
            <HiArrowRight className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">بازگشت</span>
          </button>
        )}

        {/* Hamburger Menu - Only visible on mobile */}
        <button
          onClick={isChatPage ? toggleChatSidebar : toggleSidebar}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-[#64748b] hover:text-[#0039b4] hover:bg-[#E7EEFF]/50 transition-all duration-200"
          aria-label="Toggle sidebar"
        >
          <HiMenuAlt2 className="w-5 h-5" />
        </button>

        {/* Title - Consistent weight */}
        <h1 className="text-sm sm:text-base text-[#1e293b] font-medium flex-1 text-right truncate">
          راهنمای هوشمند سازمان پتروشیمی مارون
        </h1>
      </div>
    </header>
  );
}
