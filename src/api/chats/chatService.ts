import apiClient from '@/src/lib/apiClient';
import type {
  Chat,
  ChatConversePayload,
  ChatConverseResponse,
  ChatListQuery,
  ChatListResponse,
  ChatReadResponse,
  CreateChatPayload,
} from '@/src/types/types';

const CHATS_BASE_PATH = '/api/v1/chats';

export async function createChat(payload: CreateChatPayload): Promise<Chat> {
  const { data } = await apiClient.post<Chat>(`${CHATS_BASE_PATH}/create`, payload);
  return data;
}

export async function getChats(params?: ChatListQuery): Promise<ChatListResponse> {
  const { data } = await apiClient.get<ChatListResponse>(CHATS_BASE_PATH, {
    params,
  });
  return data;
}

export async function getChatById(chatId: number): Promise<ChatReadResponse> {
  const { data } = await apiClient.get<ChatReadResponse>(`${CHATS_BASE_PATH}/read/${chatId}`);
  return data;
}

export async function converse(payload: ChatConversePayload): Promise<ChatConverseResponse> {
  const { data } = await apiClient.post<ChatConverseResponse>(`${CHATS_BASE_PATH}/converse`, payload);
  return data;
}

export async function deleteChat(chatId: number): Promise<void> {
  await apiClient.delete(`${CHATS_BASE_PATH}/${chatId}`);
}

