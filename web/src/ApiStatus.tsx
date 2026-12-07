import { useEffect, useState } from "react";

import { checkHealth } from "./api.ts";

type Status = "checking" | "ok" | "down";

export function ApiStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    checkHealth()
      .then(() => setStatus("ok"))
      .catch(() => setStatus("down"));
  }, []);

  if (status === "checking") return <p className="status">Checking the API...</p>;
  if (status === "ok") return <p className="status status-ok">API connected</p>;
  return (
    <p className="status status-down">
      Can't reach the API. Is your backend running on port 8000?
    </p>
  );
}
