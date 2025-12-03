'use client';

import { useEffect } from 'react';

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { useAuthStore } from '@/src/store/authStore';
import type { UserProfile } from '@/src/types/types';
import { toastError, toastSuccess } from '@/src/utils/toast';

type LoginPayload = {
  phonenumber: string;
  otp: string;
};

type LoginResponse = {
  success?: boolean;
  message?: string;
  user?: UserProfile;
};

type LogoutResponse = {
  message?: string;
};

type UseHydrateOptions = {
  enabled?: boolean;
  staleTime?: number;
  gcTime?: number;
};

export const SESSION_ME_QUERY_KEY = ['session', 'me'] as const;

export function useLoginOtp(): UseMutationResult<LoginResponse, Error, LoginPayload> {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: loginWithOtp,
    onSuccess: async (data) => {
      if (data.user) {
        setUser(data.user);
      } else {
        await refetchAndPersistUser(queryClient, setUser);
      }

      await queryClient.invalidateQueries({ queryKey: SESSION_ME_QUERY_KEY });
      router.refresh();
      toastSuccess('با موفقیت وارد شدید');
    },
    onError: (error) => {
      toastError(error.message);
    },
  });
}

export function useLogout(): UseMutationResult<LogoutResponse | null, Error, void> {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation<LogoutResponse | null, Error, void>({
    mutationFn: logoutSession,
    onSuccess: () => {
      setUser(null);
      queryClient.removeQueries({ queryKey: SESSION_ME_QUERY_KEY });
      router.refresh();
      toastSuccess('با موفقیت خارج شدید');
    },
    onError: (error) => {
      toastError(error.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: SESSION_ME_QUERY_KEY });
    },
  });
}

export function useHydrateUser(
  options?: UseHydrateOptions,
): UseQueryResult<UserProfile, Error> {
  const setUser = useAuthStore((state) => state.setUser);

  const query = useQuery<UserProfile, Error>({
    queryKey: SESSION_ME_QUERY_KEY,
    queryFn: fetchSessionUser,
    retry: false,
    refetchOnWindowFocus: false,
    ...options,
  });

  useEffect(() => {
    if (query.isSuccess && query.data) {
      setUser(query.data);
    } else if (query.isError) {
      setUser(null);
    }
  }, [query.data, query.isError, query.isSuccess, setUser]);

  return query;
}

async function loginWithOtp(payload: LoginPayload): Promise<LoginResponse> {
  const res = await fetch('/api/session/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    cache: 'no-store',
    body: JSON.stringify(payload),
  });

  const resBody = await parseJson<LoginResponse>(res);

  if (!res.ok) {
    const message = extractErrorMessage(resBody) ?? 'Login failed';
    throw new Error(message);
  }

  return resBody ?? { success: true };
}

async function logoutSession(): Promise<LogoutResponse | null> {
  const res = await fetch('/api/session/logout', {
    method: 'POST',
    credentials: 'include',
    cache: 'no-store',
  });

  const resBody = await parseJson<LogoutResponse>(res);
  if (!res.ok) {
    const message = extractErrorMessage(resBody) ?? 'Logout failed';
    throw new Error(message);
  }

  return resBody;
}

async function fetchSessionUser(): Promise<UserProfile> {
  const res = await fetch('/api/session/me', {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store',
  });

  const resBody = await parseJson<UserProfile>(res);

  if (!res.ok) {
    const message = extractErrorMessage(resBody) ?? 'Unauthenticated';
    throw new Error(message);
  }

  if (!resBody) {
    throw new Error('Session response was empty');
  }

  return resBody;
}

async function refetchAndPersistUser(
  queryClient: QueryClient,
  setUser: (user: UserProfile | null) => void,
): Promise<UserProfile | null> {
  try {
    const user = await queryClient.fetchQuery({
      queryKey: SESSION_ME_QUERY_KEY,
      queryFn: fetchSessionUser,
    });
    setUser(user);
    return user;
  } catch {
    setUser(null);
    return null;
  }
}

async function parseJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function extractErrorMessage(body: unknown): string | undefined {
  if (!body || typeof body !== 'object') {
    return undefined;
  }
  if ('message' in body && typeof body.message === 'string') {
    return body.message;
  }
  if (
    'error' in body &&
    body.error &&
    typeof (body as Record<string, unknown>).error === 'object'
  ) {
    const localized = (body as { error?: { fa?: string; en?: string } }).error;
    return localized?.fa ?? localized?.en;
  }
  return undefined;
}

