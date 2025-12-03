import { NextRequest, NextResponse } from 'next/server';

import { clearAuthCookie, getAuthTokenFromRequest } from '@/src/utils/authCookies';

const AUTH_API_BASE_URL =
  process.env.BACKEND_BASE_URL ?? 'https://knowledge-maroon-api.netflowai.com';

export async function POST(request: NextRequest): Promise<NextResponse> {
  const token = getAuthTokenFromRequest(request);

  if (token) {
    try {
      await fetch(`${AUTH_API_BASE_URL}/api/v1auth/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      });
    } catch {
      // Ignore backend network failures — clearing the cookie is sufficient to end the session.
    }
  }

  const response = withNoStore(
    NextResponse.json({
      message: 'Successfully logged out',
      status: 200,
    }),
  );
  clearAuthCookie(response);
  return response;
}

function withNoStore<T>(response: NextResponse<T>): NextResponse<T> {
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

