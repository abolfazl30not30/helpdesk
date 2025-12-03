import { NextRequest, NextResponse } from 'next/server';

import { setAuthCookie } from '@/src/utils/authCookies';

const AUTH_API_BASE_URL =process.env.BACKEND_BASE_URL ?? 'https://knowledge-maroon-api.netflowai.com';

type LoginPayload = {
  phonenumber: unknown;
  otp: unknown;
};

type BackendLoginSuccess = {
  access_token: string;
  token_type: string;
  message?: string;
};

type BackendError = {
  detail?: string;
  message?: string;
};

export async function POST(request: NextRequest): Promise<NextResponse> {
  const body = await parseRequestBody(request);
  if (!body.success) {
    return body.response;
  }

  const params = new URLSearchParams({
    phonenumber: body.data.phonenumber,
    otp: body.data.otp,
  });

  try {
    const backendResponse = await fetch(`${AUTH_API_BASE_URL}/api/v1/auth/login?${params.toString()}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    const payload = await safeJson<BackendLoginSuccess | BackendError>(backendResponse);

    if (!backendResponse.ok || !isLoginSuccess(payload)) {
      const message = extractErrorMessage(payload) ?? 'Login failed';
      return errorResponse(message, backendResponse.status || 502);
    }

    const response = withNoStore(NextResponse.json({ success: true }));
    setAuthCookie(response, payload.access_token);
    return response;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected error while contacting auth service';
    return errorResponse(message, 500);
  }
}

async function parseRequestBody(
  request: NextRequest,
): Promise<{ success: true; data: { phonenumber: string; otp: string } } | { success: false; response: NextResponse }> {
  try {
    const body = (await request.json()) as LoginPayload | null;
    const phonenumber = typeof body?.phonenumber === 'string' ? body.phonenumber.trim() : '';
    const otp = typeof body?.otp === 'string' ? body.otp.trim() : '';

    if (!phonenumber || !otp) {
      return {
        success: false,
        response: errorResponse('phonenumber and otp are both required', 400),
      };
    }

    return { success: true, data: { phonenumber, otp } };
  } catch {
    return {
      success: false,
      response: errorResponse('Invalid JSON body', 400),
    };
  }
}

function isLoginSuccess(payload: BackendLoginSuccess | BackendError | null): payload is BackendLoginSuccess {
  return Boolean(payload && 'access_token' in payload && typeof payload.access_token === 'string');
}

async function safeJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function extractErrorMessage(payload: BackendError | BackendLoginSuccess | null): string | undefined {
  if (!payload) return undefined;
  if ('message' in payload && payload.message) return payload.message;
  if ('detail' in payload && payload.detail) return String(payload.detail);
  return undefined;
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

