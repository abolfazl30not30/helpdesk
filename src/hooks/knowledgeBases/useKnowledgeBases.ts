'use client';

import {
  useMutation,
  useQuery,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query';

import {
  getKnowledgeBaseData,
  getKnowledgeBases,
} from '@/src/api/knowledgeBases/knowledgeBaseService';
import type {
  KnowledgeBase,
  KnowledgeBaseDataQuery,
  KnowledgeBaseDataResponse,
} from '@/src/types/types';
import { toastError } from '@/src/utils/toast';

export const KNOWLEDGE_BASES_QUERY_KEY = ['knowledge-bases', 'list'] as const;

export function useKnowledgeBasesList(): UseQueryResult<KnowledgeBase[], Error> {
  return useQuery<KnowledgeBase[], Error>({
    queryKey: KNOWLEDGE_BASES_QUERY_KEY,
    queryFn: getKnowledgeBases,
    staleTime: 5 * 60 * 1000,
  });
}

export function useKnowledgeBaseData(): UseMutationResult<
  KnowledgeBaseDataResponse,
  Error,
  KnowledgeBaseDataQuery
> {
  return useMutation<KnowledgeBaseDataResponse, Error, KnowledgeBaseDataQuery>({
    mutationFn: (variables) => getKnowledgeBaseData(variables),
    onError: (error) => {
      toastError(error.message);
    },
  });
}

