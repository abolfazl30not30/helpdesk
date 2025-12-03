import { NextRequest, NextResponse } from 'next/server';

import { clearAuthCookie, getAuthTokenFromRequest } from '@/src/utils/authCookies';

const UPSTREAM_BASE_URL =
  process.env.BACKEND_BASE_URL ?? 'https://knowledge-maroon-api.netflowai.com';

type ProxyParams = {
  path?: string[] | string;
};

type ProxyRouteContext = {
  params: Promise<ProxyParams>;
};

const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailers',
  'transfer-encoding',
  'upgrade',
  'host',
]);

export async function GET(request: NextRequest, context: ProxyRouteContext): Promise<NextResponse> {
  return handleProxy(request, context);
}

export async function POST(request: NextRequest, context: ProxyRouteContext): Promise<NextResponse> {
  return handleProxy(request, context);
}

export async function PUT(request: NextRequest, context: ProxyRouteContext): Promise<NextResponse> {
  return handleProxy(request, context);
}

export async function PATCH(request: NextRequest, context: ProxyRouteContext): Promise<NextResponse> {
  return handleProxy(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: ProxyRouteContext,
): Promise<NextResponse> {
  return handleProxy(request, context);
}

async function handleProxy(request: NextRequest, context: ProxyRouteContext): Promise<NextResponse> {
  const pathParam = await resolvePathParam(context);
  const targetUrl = buildTargetUrl(pathParam, request.nextUrl.searchParams);
  const headers = buildForwardHeaders(request);

  const token = getAuthTokenFromRequest(request);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const body = await buildRequestBody(request);

  try {
    const backendResponse = await fetch(targetUrl, {
      method: request.method,
      headers,
      body,
      cache: 'no-store',
    });

    const response = await buildProxyResponse(backendResponse);

    if (backendResponse.status === 401) {
      clearAuthCookie(response);
    }

    return response;
  } catch (error) {
    return upstreamErrorResponse(error);
  }
}

function buildTargetUrl(pathParam: string[] | string | undefined, searchParams: URLSearchParams): string {
  const normalizedBase = UPSTREAM_BASE_URL.replace(/\/+$/, '');
  const path = Array.isArray(pathParam)
    ? pathParam.map((segment) => segment.trim()).filter(Boolean).join('/')
    : pathParam?.trim() ?? '';

  const url = new URL(path ? `${normalizedBase}/${path}` : normalizedBase);
  searchParams.forEach((value, key) => {
    url.searchParams.append(key, value);
  });
  return url.toString();
}

function buildForwardHeaders(request: NextRequest): Headers {
  const headers = new Headers();
  request.headers.forEach((value, key) => {
    const lowerKey = key.toLowerCase();
    if (HOP_BY_HOP_HEADERS.has(lowerKey)) {
      return;
    }
    if (lowerKey === 'content-type' || lowerKey === 'accept' || lowerKey.startsWith('x-')) {
      headers.set(key, value);
    }
  });
  return headers;
}

async function buildRequestBody(request: NextRequest): Promise<BodyInit | undefined> {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)) {
    return undefined;
  }

  const contentType = request.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    const json = await request.text();
    return json || undefined;
  }

  if (contentType.includes('application/x-www-form-urlencoded')) {
    const formData = await request.text();
    return formData || undefined;
  }

  if (request.body) {
    const arrayBuffer = await request.arrayBuffer();
    return arrayBuffer;
  }

  return undefined;
}

async function buildProxyResponse(backendResponse: Response): Promise<NextResponse> {
  const contentType = backendResponse.headers.get('content-type') ?? 'application/json';

  let response: NextResponse;

  if (contentType.includes('application/json')) {
    const text = await backendResponse.text();
    const data = text ? safeJsonParse(text) : null;
    response = withNoStore(
      NextResponse.json(data, {
        status: backendResponse.status,
      }),
    );
  } else {
    const buffer = await backendResponse.arrayBuffer();
    response = withNoStore(
      new NextResponse(buffer, {
        status: backendResponse.status,
      }),
    );
  }

  response.headers.set('Content-Type', contentType);
  return response;
}

function safeJsonParse<T>(value: string): T | null {
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function upstreamErrorResponse(error: unknown): NextResponse {
  const detail = error instanceof Error ? error.message : 'Unknown error';
  return withNoStore(
    NextResponse.json(
      {
        message: 'Upstream proxy error',
        detail,
      },
      { status: 500 },
    ),
  );
}

function withNoStore<T>(response: NextResponse<T>): NextResponse<T> {
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

async function resolvePathParam(
  context: ProxyRouteContext,
): Promise<string[] | string | undefined> {
  const params = await context.params;
  return params?.path;
}

