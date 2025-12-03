'use client';

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query';

import {
  converse,
  createChat,
  deleteChat,
  getChatById,
  getChats,
} from '@/src/api/chats/chatService';
import type {
  Chat,
  ChatConversePayload,
  ChatConverseResponse,
  ChatListQuery,
  ChatListResponse,
  ChatReadResponse,
  CreateChatPayload,
} from '@/src/types/types';
import { toastError, toastSuccess } from '@/src/utils/toast';

export const CHATS_QUERY_KEY = ['chats'] as const;

export function useChatsList(
  params?: ChatListQuery,
): UseQueryResult<ChatListResponse, Error> {
  return useQuery<ChatListResponse, Error>({
    queryKey: [...CHATS_QUERY_KEY, params ?? {}],
    queryFn: () => getChats(params),
    placeholderData:keepPreviousData,
  });
}

export function useChatDetails(
  chatId: number | null | undefined,
  options?: { enabled?: boolean },
): UseQueryResult<ChatReadResponse, Error> {
  return useQuery<ChatReadResponse, Error>({
    queryKey: [...CHATS_QUERY_KEY, 'detail', chatId],
    queryFn: () => {
      if (!chatId) throw new Error('chatId is required');
      return getChatById(chatId);
    },
    enabled: Boolean(chatId) && options?.enabled !== false,
  });
}

export function useCreateChat(): UseMutationResult<Chat, Error, CreateChatPayload> {
  const queryClient = useQueryClient();

  return useMutation<Chat, Error, CreateChatPayload>({
    mutationFn: createChat,
    onSuccess: async () => {
      toastSuccess('گفتگو با موفقیت ایجاد شد');
      await queryClient.invalidateQueries({ queryKey: CHATS_QUERY_KEY });
    },
    onError: (error) => {
      toastError(error.message);
    },
  });
}

export function useChatConverse(): UseMutationResult<
  ChatConverseResponse,
  Error,
  ChatConversePayload
> {
  return useMutation<ChatConverseResponse, Error, ChatConversePayload>({
    mutationFn: converse,
    onError: (error) => {
      toastError(error.message);
    },
  });
}

export function useDeleteChat(): UseMutationResult<void, Error, number> {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: deleteChat,
    onSuccess: async () => {
      toastSuccess('گفتگو حذف شد');
      await queryClient.invalidateQueries({ queryKey: CHATS_QUERY_KEY });
    },
    onError: (error) => {
      toastError(error.message);
    },
  });
}

