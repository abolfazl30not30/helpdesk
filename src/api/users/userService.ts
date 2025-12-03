import apiClient from '@/src/lib/apiClient';
import type {
  CreateOtpPayload,
  CreateOtpResponse,
  CreateUserPayload,
  CreateUserResponse,
  UpdateUserProfilePayload,
  UpdateUserProfileResponse,
  UserProfile,
} from '@/src/types/types';

const USERS_BASE_PATH = '/api/v1/users';

export async function createOtp(payload: CreateOtpPayload): Promise<CreateOtpResponse> {
  const { data } = await apiClient.post<CreateOtpResponse>(`${USERS_BASE_PATH}/create_otp`, payload);
  return data;
}

export async function createUser(payload: CreateUserPayload): Promise<CreateUserResponse> {
  const { data } = await apiClient.post<CreateUserResponse>(`${USERS_BASE_PATH}/create`, payload);
  return data;
}

export async function getUserProfile(): Promise<UserProfile> {
  const { data } = await apiClient.get<UserProfile>(`${USERS_BASE_PATH}/read/profile`);
  return data;
}

export async function updateUserProfile(
  payload: UpdateUserProfilePayload,
): Promise<UpdateUserProfileResponse> {
  const { data } = await apiClient.put<UpdateUserProfileResponse>(
    `${USERS_BASE_PATH}/update/profile`,
    payload,
  );
  return data;
}

