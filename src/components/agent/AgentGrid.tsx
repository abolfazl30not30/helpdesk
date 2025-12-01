'use client';

import { useState } from 'react';
import { AGENTS_MOCK } from '@/src/data/mockData';
import AgentCard from './AgentCard';
import SearchBar from '../common/SearchBar';
import { useDashboardStore } from '@/src/store/dashboardStore';

export default function AgentGrid() {
  const { openAgentModal } = useDashboardStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAgents = AGENTS_MOCK.filter((agent) =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-full p-6 lg:p-8 flex flex-col">
      <div className="flex items-start justify-between mb-8 gap-6">
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="جستجوی متخصص..."
          />
        </div>
        <h2 className="hidden lg:block text-lg font-medium text-[#1e293b] whitespace-nowrap pt-3">
          لیست متخصص ها
        </h2>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
          {filteredAgents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onClick={openAgentModal}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


