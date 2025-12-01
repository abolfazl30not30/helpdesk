'use client';

import { 
  HiDocumentText,
  HiTable,
  HiPresentationChartBar,
  HiChartBar,
  HiDatabase,
  HiMail,
  HiBookOpen,
  HiUserGroup
} from 'react-icons/hi';
import type { Agent } from '@/src/data/mockData';

interface AgentCardProps {
  agent: Agent;
  onClick: (agentId: string) => void;
}

export default function AgentCard({ agent, onClick }: AgentCardProps) {
  const getIcon = () => {
    switch (agent.iconType) {
      case 'word':
        return HiDocumentText;
      case 'excel':
        return HiTable;
      case 'powerpoint':
        return HiPresentationChartBar;
      case 'powerbi':
        return HiChartBar;
      case 'access':
        return HiDatabase;
      case 'outlook':
        return HiMail;
      case 'onenote':
        return HiBookOpen;
      case 'teams':
        return HiUserGroup;
      default:
        return HiDocumentText;
    }
  };

  const IconComponent = getIcon();

  return (
    <button
      onClick={() => onClick(agent.id)}
      className="
        group w-full flex flex-col items-center justify-center
        py-4 sm:py-6
        transition-all duration-300 ease-out
        cursor-pointer
        bg-transparent
        border-none
        outline-none
        focus:outline-none
        focus-visible:ring-2 focus-visible:ring-[#0039b4]/20
        rounded-2xl
      "
    >
      {/* Glassmorphism Squircle Icon Container */}
      <div
        className="
          flex items-center justify-center
          w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28
          rounded-[42%]
          bg-white/60
          backdrop-blur-md
          border border-white/50
          mb-3 sm:mb-4
          transition-all duration-300 ease-out
          shadow-[0_4px_20px_rgba(0,57,180,0.12)]
          group-hover:bg-white/80
          group-hover:shadow-[0_8px_32px_rgba(0,57,180,0.18)]
          group-hover:scale-105
          group-active:scale-100
        "
      >
        <IconComponent 
          className="
            w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 
            text-[#0039b4]
            transition-transform duration-300 ease-out
            group-hover:scale-110
          " 
        />
      </div>

      {/* Agent Name */}
      <h3 
        className="
          text-sm sm:text-base font-medium 
          text-[#1e293b] text-center
          transition-colors duration-300
          group-hover:text-[#0039b4]
        "
      >
        {agent.name}
      </h3>
    </button>
  );
}
