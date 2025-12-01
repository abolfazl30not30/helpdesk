'use client';

import Image from 'next/image';
import { 
  HiTable,
  HiMail,
  HiBookOpen,
  HiUserGroup
} from 'react-icons/hi';
import type { Agent } from '@/src/data/mockData';

interface AgentCardProps {
  agent: Agent;
  onClick: (agentId: string) => void;
}

// Map icon types to image paths (for agents with custom logos)
const iconImages: Record<string, string> = {
  word: '/agent-icon/word.png',
  powerpoint: '/agent-icon/powerpoint.png',
  powerbi: '/agent-icon/Power-BI.png',
  access: '/agent-icon/access.png',
  excel: '/agent-icon/excel.png',
  outlook: '/agent-icon/outlook.png',
};

export default function AgentCard({ agent, onClick }: AgentCardProps) {
  const hasImage = agent.iconType in iconImages;
  
  // Fallback icons for agents without custom logos
  const getFallbackIcon = () => {
    switch (agent.iconType) {
      case 'onenote':
        return HiBookOpen;
      case 'teams':
        return HiUserGroup;
      default:
        return HiTable;
    }
  };

  const FallbackIcon = getFallbackIcon();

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
          overflow-hidden
        "
      >
        {hasImage ? (
          <Image
            src={iconImages[agent.iconType]}
            alt={agent.name}
            width={56}
            height={56}
            className="
              w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14
              object-contain
              transition-transform duration-300 ease-out
              group-hover:scale-110
            "
          />
        ) : (
          <FallbackIcon 
            className="
              w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 
              text-[#0039b4]
              transition-transform duration-300 ease-out
              group-hover:scale-110
            " 
          />
        )}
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
