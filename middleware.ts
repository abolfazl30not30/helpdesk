import { NextRequest, NextResponse } from 'next/server';

import { getAuthCookieName } from '@/src/utils/authCookies';

const AUTH_COOKIE_NAME = getAuthCookieName();
const AUTH_PAGE_PATH = '/';
const DASHBOARD_PATH_PREFIX = '/dashboard';
const SESSION_VALIDATE_PATH = '/api/session/me';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Let Next.js handle static assets and API routes (configured via matcher).
  if (shouldBypass(pathname)) {
    return NextResponse.next();
  }

  const isAuthPage = pathname === AUTH_PAGE_PATH;
  const isProtectedRoute = pathname.startsWith(DASHBOARD_PATH_PREFIX);
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (isProtectedRoute && !token) {
    return redirectTo(AUTH_PAGE_PATH, request);
  }

  const shouldValidateSession =
    Boolean(token) && (isProtectedRoute || isAuthPage);

  const hasValidSession = shouldValidateSession
    ? await validateSession(request)
    : false;

  if (isProtectedRoute) {
    if (!hasValidSession) {
      return redirectTo(AUTH_PAGE_PATH, request);
    }
    return NextResponse.next();
  }

  if (isAuthPage && hasValidSession) {
    return redirectTo('/dashboard', request);
  }

  return NextResponse.next();
}

function shouldBypass(pathname: string): boolean {
  return pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.startsWith('/static');
}

async function validateSession(request: NextRequest): Promise<boolean> {
  try {
    const validationUrl = new URL(SESSION_VALIDATE_PATH, request.url);
    const response = await fetch(validationUrl, {
      headers: {
        cookie: request.headers.get('cookie') ?? '',
      },
      cache: 'no-store',
    });

    return response.ok;
  } catch {
    return false;
  }
}

function redirectTo(path: string, request: NextRequest): NextResponse {
  const url = new URL(path, request.url);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};

