'use client';

import { useMemo, useState } from 'react';

import { useKnowledgeBasesList } from '@/src/hooks/knowledgeBases/useKnowledgeBases';
import { mapKnowledgeBaseToAgent } from '@/src/utils/agentMapping';
import { AgentGridSkeleton } from '@/src/components/skeleton';
import AgentCard from './AgentCard';
import SearchBar from '../common/SearchBar';
import { useDashboardStore } from '@/src/store/dashboardStore';

export default function AgentGrid() {
  const { openAgentModal } = useDashboardStore();
  const [searchQuery, setSearchQuery] = useState('');
  const { data, isLoading, isError, refetch } = useKnowledgeBasesList();

  const agents = useMemo(() => {
    if (!data) return [];
    return data.map(mapKnowledgeBaseToAgent);
  }, [data]);

  const filteredAgents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return agents;
    return agents.filter((agent) => agent.name.toLowerCase().includes(query));
  }, [agents, searchQuery]);

  if (isLoading) {
    return <AgentGridSkeleton />;
  }

  if (isError) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-[#475569]">مشکلی در بارگذاری لیست دستیارها به وجود آمد.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#0039b4] text-white rounded-xl shadow hover:bg-[#002a80] transition"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header Section - Title and Search stacked vertically */}
      <div className="px-4 sm:px-6 lg:px-8 pt-5 pb-3">
        {/* Title - Right aligned (RTL) */}
        <h2 className="text-base sm:text-lg font-iranSans !font-bold text-[#1e293b] mb-3">
          لیست‌دستیارها
        </h2>
        
        {/* Search Bar - Centered, matching grid width (640px = same as agent cards grid) */}
        <div className="w-full max-w-[640px] mx-auto">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="جستجوی دستیار..."
          />
        </div>
      </div>

      {/* Agent Cards Grid Container */}
      <div className="flex-1 overflow-auto custom-scrollbar px-4 sm:px-6 lg:px-8 pt-3 pb-6">
        {/* Centered container for grid */}
        <div className="flex flex-col items-center">
          {/* Agent Cards Grid */}
          <div 
            className="
              grid
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              gap-x-2 sm:gap-x-3 lg:gap-x-4
              gap-y-1 sm:gap-y-2
              justify-items-center
              w-full max-w-[640px]
            "
          >
            {filteredAgents.map((agent) => (
              <div 
                key={agent.id}
                className="w-full flex justify-center"
              >
                <AgentCard
                  agent={agent}
                  onClick={openAgentModal}
                />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredAgents.length === 0 && (
            <div className="flex items-center justify-center h-48 text-[#64748b]">
              <p>دستیاری یافت نشد</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

