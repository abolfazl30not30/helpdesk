export type KnowledgeBaseSummary = Record<string, unknown>;

export type KnowledgeBase = {
  id: number;
  name: string;
  description: string;
};

export type KnowledgeBaseDataEntry = Record<string, unknown>;

export type KnowledgeBaseDataQuery = {
  kbId: number;
  page?: number;
  size?: number;
};

export type KnowledgeBaseDataResponse = {
  page?: number;
  size?: number;
  total?: number;
  knowledge_base_id?: number;
  items: KnowledgeBaseDataEntry[];
};

export type Chat = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  knowledge_base: KnowledgeBase | null;
};

export type ChatMessage = {
  role: string;
  content: string;
};

export type ChatListQuery = {
  page?: number;
  size?: number;
};

export type ChatListResponse = {
  items: Chat[];
  total: number;
  page: number;
  size: number;
  pages: number;
};

export type ChatReadResponse = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  knowledge_base: KnowledgeBase | null;
  messages: ChatMessage[];
  system_instruction_id: number | null;
  knowledge_base_id: number | null;
};

export type CreateChatPayload = {
  knowledge_base_id: number;
};

export type ChatConversePayload = {
  chat_id: number;
  question: string;
};

export type ChatConverseResponse = {
  answer: string;
};

export type UserProfile = {
  id: number;
  phonenumber: string;
  national_id: string | null;
  first_name: string | null;
  last_name: string | null;
  father_name: string | null;
  is_superuser: boolean;
  is_banned: boolean;
  created_at: string | null;
  updated_at: string | null;
  last_usage_at: string | null;
  knowledge_bases: KnowledgeBaseSummary[];
};

export type CreateOtpPayload = {
  phonenumber: string;
};

export type CreateOtpResponse = {
  phonenumber: string;
};

export type CreateUserPayload = {
  national_id: string;
  phonenumber: string;
  first_name: string;
  last_name: string;
  father_name: string;
  is_superuser: boolean;
};

export type CreateUserResponse = UserProfile;

export type UpdateUserProfilePayload = {
  national_id: string;
  phonenumber: string;
  first_name: string;
  last_name: string;
  father_name: string;
};

export type UpdateUserProfileResponse = UserProfile;
