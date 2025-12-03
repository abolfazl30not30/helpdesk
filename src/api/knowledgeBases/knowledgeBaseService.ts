import apiClient from '@/src/lib/apiClient';
import type {
  KnowledgeBase,
  KnowledgeBaseDataQuery,
  KnowledgeBaseDataResponse,
} from '@/src/types/types';

const KNOWLEDGE_BASES_BASE_PATH = '/api/v1/knowledge-bases';

export async function getKnowledgeBases(): Promise<KnowledgeBase[]> {
  const { data } = await apiClient.get<KnowledgeBase[]>(KNOWLEDGE_BASES_BASE_PATH);
  return data;
}

export async function getKnowledgeBaseData(
  params: KnowledgeBaseDataQuery,
): Promise<KnowledgeBaseDataResponse> {
  const { kbId, page, size } = params;
  const { data } = await apiClient.get<KnowledgeBaseDataResponse>(
    `${KNOWLEDGE_BASES_BASE_PATH}/data/read/${kbId}`,
    {
      params: {
        page,
        size,
      },
    },
  );
  return data;
}

