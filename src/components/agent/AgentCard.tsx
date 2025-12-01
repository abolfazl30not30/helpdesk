'use client';

import { HiFolder, HiBriefcase, HiLightningBolt } from 'react-icons/hi';
import { Button } from 'antd';
import type { Agent } from '@/src/data/mockData';

interface AgentCardProps {
  agent: Agent;
  onClick: (agentId: string) => void;
}

export default function AgentCard({ agent, onClick }: AgentCardProps) {
  const getIcon = () => {
    switch (agent.iconType) {
      case 'folder':
        return HiFolder;
      case 'briefcase':
        return HiBriefcase;
      case 'ai':
        return HiLightningBolt;
      default:
        return HiFolder;
    }
  };

  const IconComponent = getIcon();

  return (
    <Button
      type="text"
      onClick={() => onClick(agent.id)}
      className="
        group !flex !flex-col !items-center !justify-center
        !transition-all !duration-300 !ease-in-out
        !cursor-pointer
        !w-full !h-auto !p-0
        !bg-transparent !border-none !shadow-none
        hover:!bg-transparent
      "
    >
      <div
        className="
          flex items-center justify-center
          w-24 h-24 rounded-full
          bg-[#0b2d87]/5
          mb-4
          transition-all duration-300 ease-in-out
          group-hover:bg-[#E7EEFF]
          group-hover:scale-105
        "
      >
        <IconComponent className="w-12 h-12 text-[#0b2d87]" />
      </div>

      <h3 className="text-base font-medium text-[#1e293b] text-center">
        {agent.name}
      </h3>
    </Button>
  );
}


