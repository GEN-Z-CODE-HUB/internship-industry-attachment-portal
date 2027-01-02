import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  AuthApiError,
  endServerSession,
  fetchWithAccessToken,
  getAuthenticatedUser,
  signInWithPassword,
  type AuthenticatedUser,
} from "./auth-api";

type AuthSession = {
  accessToken: string;
  expiresAt: number;
  user: AuthenticatedUser;
};

type AuthContextValue = {
  user: AuthenticatedUser | null;
  notice: string;
  signIn: (email: string, password: string) => Promise<AuthenticatedUser>;
  signOut: () => Promise<void>;
  clearNotice: () => void;
  request: (path: string, init?: RequestInit) => Promise<Response>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const SIGN_OUT_NOTICE =
  "Signed out in this browser. The current backend cannot revoke an issued token yet.";
const EXPIRED_NOTICE = "Your session expired. Please sign in again.";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!session) return;

    const delay = session.expiresAt - Date.now();
    if (delay <= 0) {
      setSession(null);
      setNotice(EXPIRED_NOTICE);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSession(null);
      setNotice(EXPIRED_NOTICE);
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [session]);

  const signIn = useCallback(async (email: string, password: string) => {
    setNotice("");
    const tokenResponse = await signInWithPassword(email, password);
    const user = await getAuthenticatedUser(tokenResponse.access_token);
    if (!user.is_active) {
      throw new AuthApiError(401, "Invalid email or password.");
    }

    setSession({
      accessToken: tokenResponse.access_token,
      expiresAt: Date.now() + tokenResponse.expires_in * 1000,
      user,
    });
    return user;
  }, []);

  const signOut = useCallback(async () => {
    const currentSession = session;
    setSession(null);
    if (!currentSession) return;

    setNotice(SIGN_OUT_NOTICE);
    try {
      await endServerSession(currentSession.accessToken);
    } catch {
      setNotice(
        "Signed out in this browser, but the server could not confirm sign-out.",
      );
    }
  }, [session]);

  const request = useCallback(
    async (path: string, init?: RequestInit) => {
      if (!session) {
        throw new AuthApiError(401, "Authentication is required.");
      }

      const response = await fetchWithAccessToken(
        path,
        session.accessToken,
        init,
      );

      if (response.status === 401) {
        setSession(null);
        setNotice(EXPIRED_NOTICE);
      }

      return response;
    },
    [session],
  );

  const clearNotice = useCallback(() => setNotice(""), []);
  const value = useMemo(
    () => ({ user: session?.user ?? null, notice, signIn, signOut, clearNotice, request }),
    [clearNotice, notice, request, session, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return context;
}
