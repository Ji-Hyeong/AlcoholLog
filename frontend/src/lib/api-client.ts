import type {
  ApiErrorResponse,
  CreateSessionRequest,
  DrinkingSessionResponse,
  FriendResponse,
  RelationshipType,
  UserResponse,
} from '@/types/api';

export class ApiClientError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
  }
}

async function request<T>(
  baseUrl: string,
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as ApiErrorResponse | null;
    throw new ApiClientError(
      error?.message ?? '서버 요청에 실패했습니다.',
      response.status,
      error?.code,
    );
  }

  return response.json() as Promise<T>;
}

function userHeaders(userId: number): HeadersInit {
  return { 'X-User-Id': String(userId) };
}

export const api = {
  createUser: (baseUrl: string, input: { email: string; nickname: string }) =>
    request<UserResponse>(baseUrl, '/api/users', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  getUser: (baseUrl: string, userId: number) =>
    request<UserResponse>(baseUrl, `/api/users/${userId}`),

  getFriends: (baseUrl: string, userId: number) =>
    request<FriendResponse[]>(baseUrl, '/api/friends', {
      headers: userHeaders(userId),
    }),

  createFriend: (
    baseUrl: string,
    userId: number,
    input: { name: string; relationship: RelationshipType },
  ) =>
    request<FriendResponse>(baseUrl, '/api/friends', {
      method: 'POST',
      headers: userHeaders(userId),
      body: JSON.stringify(input),
    }),

  getSessions: (baseUrl: string, userId: number) =>
    request<DrinkingSessionResponse[]>(baseUrl, '/api/drinking-sessions', {
      headers: userHeaders(userId),
    }),

  getSession: (baseUrl: string, userId: number, sessionId: number) =>
    request<DrinkingSessionResponse>(
      baseUrl,
      `/api/drinking-sessions/${sessionId}`,
      { headers: userHeaders(userId) },
    ),

  createSession: (baseUrl: string, userId: number, input: CreateSessionRequest) =>
    request<DrinkingSessionResponse>(baseUrl, '/api/drinking-sessions', {
      method: 'POST',
      headers: userHeaders(userId),
      body: JSON.stringify(input),
    }),
};
