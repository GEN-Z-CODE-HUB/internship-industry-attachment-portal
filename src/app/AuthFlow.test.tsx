import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router";
import { AuthProvider, useAuth } from "./AuthProvider";
import type { BackendRole } from "./auth-api";
import RequireAuthentication from "./RequireAuthentication";
import SignIn from "./SignIn";

type MockOptions = {
  role?: BackendRole;
  loginStatus?: number;
  expiresIn?: number;
  privateStatus?: number;
};

type RecordedRequest = {
  url: string;
  init?: RequestInit;
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function mockFetch(options: MockOptions = {}): RecordedRequest[] {
  const requests: RecordedRequest[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      requests.push({ url, init });

      if (url.endsWith("/health")) {
        return jsonResponse({ status: "healthy", api: "healthy", database: "connected" });
      }
      if (url.endsWith("/auth/login")) {
        if (options.loginStatus) {
          return jsonResponse({ detail: "Invalid email or password" }, options.loginStatus);
        }
        return jsonResponse({
          access_token: "test-access-token",
          token_type: "bearer",
          expires_in: options.expiresIn ?? 1800,
        });
      }
      if (url.endsWith("/auth/me")) {
        return jsonResponse({
          id: "user-1",
          email: "user@example.com",
          role: options.role ?? "student",
          is_active: true,
        });
      }
      if (url.endsWith("/auth/logout")) return new Response(null, { status: 204 });
      if (url.endsWith("/private")) {
        return jsonResponse(
          { detail: options.privateStatus === 403 ? "Forbidden" : "Unauthorized" },
          options.privateStatus ?? 200,
        );
      }

      throw new Error(`Unexpected request to ${url}`);
    }),
  );
  return requests;
}

function Workspace({ title }: { title: string }) {
  const { user, request, signOut } = useAuth();
  const navigate = useNavigate();
  const [requestStatus, setRequestStatus] = useState("");

  const checkPrivateEndpoint = async () => {
    const response = await request("/private");
    setRequestStatus(String(response.status));
  };

  return (
    <main>
      <h1>{title} workspace</h1>
      <p>{user?.role}</p>
      <button onClick={() => navigate("/admin/dashboard")}>Open administrator workspace</button>
      <button onClick={() => void checkPrivateEndpoint()}>Call protected endpoint</button>
      <button onClick={() => { void signOut(); navigate("/"); }}>Sign out</button>
      {requestStatus && <p>{requestStatus}</p>}
    </main>
  );
}

function TestApp({ initialPath = "/" }: { initialPath?: string }) {
  return (
    <AuthProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route element={<RequireAuthentication />}>
            <Route path="/dashboard" element={<Workspace title="Student" />} />
            <Route path="/company/dashboard" element={<Workspace title="Company" />} />
            <Route path="/supervisor/dashboard" element={<Workspace title="Supervisor" />} />
            <Route path="/admin/dashboard" element={<Workspace title="Administrator" />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

async function submitSignIn() {
  fireEvent.change(screen.getByLabelText(/Email address/), {
    target: { value: " User@Example.com " },
  });
  fireEvent.change(screen.getByLabelText(/Password/), {
    target: { value: "StrongPassword!123" },
  });
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
  });
}

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("backend sign-in", () => {
  it("uses the server role and keeps credentials out of browser storage", async () => {
    const requests = mockFetch({ role: "company_representative" });
    render(<TestApp />);

    await submitSignIn();

    expect(await screen.findByRole("heading", { name: "Company workspace" })).toBeTruthy();
    const loginRequest = requests.find((request) => request.url.endsWith("/auth/login"));
    const profileRequest = requests.find((request) => request.url.endsWith("/auth/me"));
    expect(JSON.parse(String(loginRequest?.init?.body))).toEqual({
      email: "user@example.com",
      password: "StrongPassword!123",
    });
    expect(new Headers(profileRequest?.init?.headers).get("Authorization")).toBe(
      "Bearer test-access-token",
    );

    const storedValues = [
      ...Object.values(window.localStorage),
      ...Object.values(window.sessionStorage),
    ].join(" ");
    expect(storedValues).not.toContain("test-access-token");
    expect(storedValues).not.toContain("StrongPassword!123");
  });

  it("shows a generic authentication error for invalid credentials", async () => {
    mockFetch({ loginStatus: 401 });
    render(<TestApp />);

    await submitSignIn();

    expect(await screen.findByText("Invalid email or password.")).toBeTruthy();
    expect(screen.queryByText("User@Example.com")).toBeNull();
  });

  it("redirects unauthenticated and expired sessions to sign-in", async () => {
    mockFetch({ expiresIn: 1 });
    render(<TestApp initialPath="/dashboard" />);

    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeTruthy();
    await submitSignIn();
    expect(await screen.findByRole("heading", { name: "Student workspace" })).toBeTruthy();

    expect(await screen.findByText(/Your session expired/i, {}, { timeout: 2500 })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeTruthy();
  });

  it("denies another role's route without changing the server role", async () => {
    mockFetch({ role: "student" });
    render(<TestApp />);
    await submitSignIn();
    expect(await screen.findByRole("heading", { name: "Student workspace" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Open administrator workspace" }));

    expect(await screen.findByRole("heading", { name: "Access denied" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Return to your workspace" }).getAttribute("href"))
      .toBe("/dashboard");
  });

  it("keeps the session after a 403 response", async () => {
    const requests = mockFetch({ privateStatus: 403 });
    render(<TestApp />);
    await submitSignIn();
    expect(await screen.findByRole("heading", { name: "Student workspace" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Call protected endpoint" }));
    expect(await screen.findByText("403")).toBeTruthy();
    expect(screen.getByText("student")).toBeTruthy();

    const protectedCall = requests.find((request) => request.url.endsWith("/private"));
    expect(new Headers(protectedCall?.init?.headers).get("Authorization")).toBe(
      "Bearer test-access-token",
    );
  });

  it("clears the session after a 401 response", async () => {
    mockFetch({ privateStatus: 401 });
    render(<TestApp />);
    await submitSignIn();
    expect(await screen.findByRole("heading", { name: "Student workspace" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Call protected endpoint" }));

    expect(await screen.findByText(/Your session expired/i)).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Welcome back" })).toBeTruthy();
  });

  it("calls logout and clears the in-memory session", async () => {
    const requests = mockFetch();
    render(<TestApp />);
    await submitSignIn();
    expect(await screen.findByRole("heading", { name: "Student workspace" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    expect(await screen.findByText(/Signed out in this browser/i)).toBeTruthy();
    const logoutRequest = requests.find((request) => request.url.endsWith("/auth/logout"));
    expect(logoutRequest?.init?.method).toBe("POST");
    expect(new Headers(logoutRequest?.init?.headers).get("Authorization")).toBe(
      "Bearer test-access-token",
    );
  });
});
