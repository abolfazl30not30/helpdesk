import axios, { AxiosError } from 'axios';

export type BackendError = {
  message?: string;
  statusCode?: number;
  detail?: string;
  [key: string]: unknown;
};

/**
 * Allow runtime configuration so environments can swap between the session BFF (`/api`)
 * and the general backend proxy (`/api/proxy`) without code changes.
 */
const API_BASE_PATH = process.env.NEXT_PUBLIC_API_BASE_PATH ?? '/api/proxy';

const apiClient = axios.create({
  baseURL: API_BASE_PATH,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<BackendError>) => {
    if (!axios.isAxiosError<BackendError>(error)) {
      return Promise.reject(error);
    }

    const status = error.response?.status;
    const backendBody = error.response?.data;

    if (status === 401) {
    
      return Promise.reject(error);
    }

    const fallback =
      backendBody?.message ??
      backendBody?.detail ??
      (typeof error.message === 'string' ? error.message : 'سیستم با خطا روبه رو شده است');

    const normalizedMessage = status ? `${status}: ${fallback}` : fallback;
    return Promise.reject(new Error(normalizedMessage));
  },
);

export default apiClient;

