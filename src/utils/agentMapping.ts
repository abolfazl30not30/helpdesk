import type { KnowledgeBase } from '@/src/types/types';
import type { AssistantAgent, AgentIcon } from '@/src/types/agent';

export const AGENT_ICON_PATHS: Record<AgentIcon, string> = {
  word: '/agent-icon/word.png',
  excel: '/agent-icon/excel.png',
  powerpoint: '/agent-icon/powerpoint.png',
  powerbi: '/agent-icon/Power-BI.png',
  access: '/agent-icon/access.png',
  outlook: '/agent-icon/outlook.png',
  onenote: '/agent-icon/word.png',
  teams: '/agent-icon/outlook.png',
  default: '/agent-icon/word.png',
};

const DEFAULT_ICON: AgentIcon = 'default';

const ICON_KEYWORDS: Array<{ icon: AgentIcon; keywords: string[] }> = [
  { icon: 'word', keywords: ['word', 'ورد'] },
  { icon: 'excel', keywords: ['excel', 'اکسل'] },
  { icon: 'powerpoint', keywords: ['powerpoint', 'پاورپوینت'] },
  { icon: 'powerbi', keywords: ['powerbi', 'power-bi', 'power bi', 'پاور بی'] },
  { icon: 'access', keywords: ['access', 'اکسس'] },
  { icon: 'outlook', keywords: ['outlook', 'آوتلوک', 'اوتلوک'] },
  { icon: 'onenote', keywords: ['onenote', 'وان‌نوت', 'وان نوت'] },
  { icon: 'teams', keywords: ['teams', 'تیمز'] },
];

export function mapKnowledgeBaseToAgent(kb: KnowledgeBase): AssistantAgent {
  return {
    id: String(kb.id),
    name: kb.name,
    description: kb.description ?? '',
    iconType: inferIconType(kb.name),
  };
}

export function inferIconType(name: string): AgentIcon {
  const normalized = name.toLowerCase().replace(/\s+/g, '');
  for (const entry of ICON_KEYWORDS) {
    if (
      entry.keywords.some((keyword) =>
        normalized.includes(keyword.toLowerCase().replace(/\s+/g, '')),
      )
    ) {
      return entry.icon;
    }
  }
  return DEFAULT_ICON;
}

export function deriveFeatureList(description: string, max = 3): string[] {
  if (!description) return [];
  const segments = description
    .split(/[\.\n،]/)
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0);
  return segments.slice(0, max);
}

