import { API_V1_BASE_URL } from "./api";

export const backendRoles = [
  "student",
  "company_representative",
  "university_supervisor",
  "university_administrator",
] as const;

export type BackendRole = (typeof backendRoles)[number];

export type AuthenticatedUser = {
  id: string;
  email: string;
  role: BackendRole;
  is_active: boolean;
};

type TokenResponse = {
  access_token: string;
  token_type: "bearer";
  expires_in: number;
};

export class AuthApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "AuthApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isBackendRole(value: unknown): value is BackendRole {
  return typeof value === "string" && backendRoles.some((role) => role === value);
}

function isTokenResponse(value: unknown): value is TokenResponse {
  return (
    isRecord(value) &&
    typeof value.access_token === "string" &&
    value.access_token.length > 0 &&
    value.token_type === "bearer" &&
    typeof value.expires_in === "number" &&
    Number.isInteger(value.expires_in) &&
    Number.isFinite(value.expires_in) &&
    value.expires_in > 0
  );
}

function isAuthenticatedUser(value: unknown): value is AuthenticatedUser {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.email === "string" &&
    isBackendRole(value.role) &&
    typeof value.is_active === "boolean"
  );
}

function errorMessageForStatus(status: number): string {
  if (status === 401) return "Invalid email or password.";
  if (status === 403) return "You do not have permission to access this page.";
  if (status === 429) return "Too many sign-in attempts. Try again later.";
  return "Unable to sign in. Please try again.";
}

async function parseSuccess<T>(
  response: Response,
  isExpectedType: (value: unknown) => value is T,
): Promise<T> {
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new AuthApiError(
      response.status,
      "The authentication service returned an invalid response.",
    );
  }

  if (!isExpectedType(body)) {
    throw new AuthApiError(
      response.status,
      "The authentication service returned an invalid response.",
    );
  }

  return body;
}

async function checkedResponse(response: Response): Promise<Response> {
  if (!response.ok) {
    throw new AuthApiError(response.status, errorMessageForStatus(response.status));
  }
  return response;
}

export async function signInWithPassword(
  email: string,
  password: string,
): Promise<TokenResponse> {
  const response = await fetch(`${API_V1_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  return parseSuccess(await checkedResponse(response), isTokenResponse);
}

export async function getAuthenticatedUser(
  accessToken: string,
): Promise<AuthenticatedUser> {
  const response = await fetchWithAccessToken("/auth/me", accessToken);
  return parseSuccess(await checkedResponse(response), isAuthenticatedUser);
}

export async function endServerSession(accessToken: string): Promise<void> {
  const response = await fetchWithAccessToken("/auth/logout", accessToken, {
    method: "POST",
  });
  await checkedResponse(response);
}

export function fetchWithAccessToken(
  path: string,
  accessToken: string,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("Authorization", `Bearer ${accessToken}`);

  return fetch(`${API_V1_BASE_URL}${path}`, { ...init, headers });
}
