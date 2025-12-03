export type AgentIcon =
  | 'word'
  | 'excel'
  | 'powerpoint'
  | 'powerbi'
  | 'access'
  | 'outlook'
  | 'onenote'
  | 'teams'
  | 'default';

export type AssistantAgent = {
  id: string;
  name: string;
  description: string;
  iconType: AgentIcon;
};

