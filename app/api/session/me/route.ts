import { NextRequest, NextResponse } from 'next/server';

import { clearAuthCookie, getAuthTokenFromRequest } from '@/src/utils/authCookies';

const AUTH_API_BASE_URL =process.env.BACKEND_BASE_URL ?? 'https://knowledge-maroon-api.netflowai.com';

type BackendUser = {
  national_id: string | null;
  phonenumber: string;
  id: number;
  first_name: string | null;
  last_name: string | null;
  father_name: string | null;
  is_superuser: boolean;
  is_banned: boolean;
};

type BackendError = {
  message?: string;
  detail?: string;
};

export async function GET(request: NextRequest): Promise<NextResponse> {
  const token = getAuthTokenFromRequest(request);
  if (!token) {
    return unauthorizedResponse();
  }

  try {
    const backendResponse = await fetch(`${AUTH_API_BASE_URL}/api/v1/auth/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (backendResponse.ok) {
      const user = (await backendResponse.json()) as BackendUser;
      return withNoStore(NextResponse.json(user));
    }

    if (backendResponse.status === 401) {
      const response = unauthorizedResponse();
      clearAuthCookie(response);
      return response;
    }

    const payload = await safeJson<BackendError>(backendResponse);
    const message = extractErrorMessage(payload) ?? 'Failed to fetch user profile';
    return errorResponse(message, backendResponse.status || 502);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected error while contacting auth service';
    return errorResponse(message, 500);
  }
}

async function safeJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function extractErrorMessage(payload: BackendError | null): string | undefined {
  if (!payload) return undefined;
  if (payload.message) return payload.message;
  if (payload.detail) return payload.detail;
  return undefined;
}

function unauthorizedResponse(): NextResponse {
  return withNoStore(
    NextResponse.json(
      {
        message: 'Unauthenticated',
        status: 401,
      },
      { status: 401 },
    ),
  );
}

function errorResponse(message: string, status: number): NextResponse {
  return withNoStore(
    NextResponse.json(
      {
        message,
        status,
      },
      { status },
    ),
  );
}

function withNoStore<T>(response: NextResponse<T>): NextResponse<T> {
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

