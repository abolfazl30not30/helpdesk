'use client';

import Image from 'next/image';

import type { AssistantAgent } from '@/src/types/agent';
import { AGENT_ICON_PATHS } from '@/src/utils/agentMapping';

interface AgentCardProps {
  agent: AssistantAgent;
  onClick: (agentId: string) => void;
}

export default function AgentCard({ agent, onClick }: AgentCardProps) {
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
        <Image
          src={AGENT_ICON_PATHS[agent.iconType] ?? AGENT_ICON_PATHS.default}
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
