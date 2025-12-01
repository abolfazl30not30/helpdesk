'use client';

import { HiMenuAlt2 } from 'react-icons/hi';
import { useDashboardStore } from '@/src/store/dashboardStore';

export default function Header() {
  const { toggleSidebar } = useDashboardStore();

  return (
    <header className="w-full py-2.5 px-4 sm:px-6 lg:px-12 border-b border-[#64748b]/10 flex-shrink-0">
      <div className="max-w-[1600px] mx-auto flex items-center gap-3">
        {/* Hamburger Menu - Only visible on mobile */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-[#64748b] hover:text-[#0039b4] hover:bg-[#E7EEFF]/50 transition-all duration-200"
          aria-label="Toggle sidebar"
        >
          <HiMenuAlt2 className="w-5 h-5" />
        </button>

        {/* Title - Consistent weight */}
        <h1 className="text-sm sm:text-base text-[#1e293b] font-medium flex-1 text-right truncate">
          راهنمای هوشمند سازمانی پتروشیمی مارون
        </h1>
      </div>
    </header>
  );
}
