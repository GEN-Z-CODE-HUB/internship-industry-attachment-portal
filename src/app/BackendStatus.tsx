import { useEffect, useState } from "react";

type BackendStatus = "checking" | "connected" | "unhealthy" | "unavailable";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export function BackendStatusNotice() {
  const [status, setStatus] = useState<BackendStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiBaseUrl.replace(/\/$/, "")}/health`, { signal: controller.signal })
      .then((response) => setStatus(response.ok ? "connected" : "unhealthy"))
      .catch(() => {
        if (!controller.signal.aborted) setStatus("unavailable");
      });

    return () => controller.abort();
  }, []);

  const message = {
    checking: "Checking API and database status…",
    connected: "API and database are connected.",
    unhealthy: "API is running, but the database is unavailable.",
    unavailable: "API is unavailable. Start the backend to enable live services.",
  }[status];

  return <p className={`backend-status ${status}`} role="status" aria-live="polite">{message}</p>;
}
