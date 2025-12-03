'use client';

import { useEffect } from 'react';

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import {
  createOtp,
  createUser,
  getUserProfile,
  updateUserProfile,
} from '@/src/api/users/userService';
import { useAuthStore } from '@/src/store/authStore';
import type {
  CreateOtpPayload,
  CreateOtpResponse,
  CreateUserPayload,
  CreateUserResponse,
  UpdateUserProfilePayload,
  UpdateUserProfileResponse,
  UserProfile,
} from '@/src/types/types';
import { toastError, toastSuccess } from '@/src/utils/toast';

export const USER_PROFILE_QUERY_KEY = ['users', 'profile'] as const;

export function useCreateOtp(): UseMutationResult<CreateOtpResponse, Error, CreateOtpPayload> {
  return useMutation<CreateOtpResponse, Error, CreateOtpPayload>({
    mutationFn: createOtp,
    onSuccess: () => {
      toastSuccess('کد تایید با موفقیت ارسال شد');
    },
    onError: (error) => {
      toastError(error.message);
    },
  });
}

export function useCreateUser(): UseMutationResult<CreateUserResponse, Error, CreateUserPayload> {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation<CreateUserResponse, Error, CreateUserPayload>({
    mutationFn: createUser,
    onSuccess: async (user) => {
      setUser(user);
      toastSuccess('کاربر با موفقیت ایجاد شد');
      await queryClient.invalidateQueries({ queryKey: USER_PROFILE_QUERY_KEY });
      router.refresh();
    },
    onError: (error) => {
      toastError(error.message);
    },
  });
}

type UseUserProfileOptions = {
  enabled?: boolean;
  staleTime?: number;
  gcTime?: number;
};

export function useUserProfile(
  options?: UseUserProfileOptions,
): UseQueryResult<UserProfile, Error> {
  const setUser = useAuthStore((state) => state.setUser);

  const query = useQuery<UserProfile, Error>({
    queryKey: USER_PROFILE_QUERY_KEY,
    queryFn: getUserProfile,
    refetchOnWindowFocus: false,
    ...options,
  });

  useEffect(() => {
    if (query.isSuccess && query.data) {
      setUser(query.data);
    }
  }, [query.data, query.isSuccess, setUser]);

  return query;
}

export function useUpdateUserProfile(): UseMutationResult<
  UpdateUserProfileResponse,
  Error,
  UpdateUserProfilePayload
> {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation<UpdateUserProfileResponse, Error, UpdateUserProfilePayload>({
    mutationFn: updateUserProfile,
    onSuccess: async (profile) => {
      setUser(profile);
      toastSuccess('پروفایل با موفقیت بروزرسانی شد');
      await queryClient.invalidateQueries({ queryKey: USER_PROFILE_QUERY_KEY });
    },
    onError: (error) => {
      toastError(error.message);
    },
  });
}

