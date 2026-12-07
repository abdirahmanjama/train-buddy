// Every call to the backend goes through here.

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`/api${path}`);
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(response.status, body?.error ?? `Request failed with ${response.status}`);
  }
  return body as T;
}

export function checkHealth() {
  return getJson<{ status: string }>("/health");
}

// Add your own functions below, e.g. getStations(search?: string)
