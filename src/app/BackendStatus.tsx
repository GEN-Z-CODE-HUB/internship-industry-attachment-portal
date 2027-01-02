import { useEffect, useState } from "react";
import { API_BASE_URL } from "./api";

type BackendStatus = "checking" | "connected" | "unhealthy" | "unavailable";

export function BackendStatusNotice() {
  const [status, setStatus] = useState<BackendStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/health`, { signal: controller.signal })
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
