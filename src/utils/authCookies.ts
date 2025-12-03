import { NextRequest, NextResponse } from 'next/server';

const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME ?? 'auth_token';
const AUTH_COOKIE_MAX_AGE_SECONDS = Number(
  process.env.AUTH_COOKIE_MAX_AGE ?? 60 * 60 * 24, // default 24h
);

/**
 * Persist the access token in an HTTP-only cookie so the browser never sees the raw JWT.
 */
export function setAuthCookie(response: NextResponse, token: string): void {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: AUTH_COOKIE_MAX_AGE_SECONDS,
  });
}

/**
 * Remove the auth cookie which effectively signs the user out on the client.
 */
export function clearAuthCookie(response: NextResponse): void {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}

/**
 * Helper to read the auth token from an incoming NextRequest.
 */
export function getAuthTokenFromRequest(request: NextRequest): string | null {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  return token ?? null;
}

export function getAuthCookieName(): string {
  return AUTH_COOKIE_NAME;
}

