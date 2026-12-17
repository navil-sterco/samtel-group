const BASE = 'https://project-demo.in/samtel-group-backend/api';

export async function apiGet<T>(path: string, revalidate = 0): Promise<T | null> {
  if (!BASE) {
    console.error("API_BASE_URL is not set");
    return null;
  }
  try {
    const res = await fetch(`${BASE}${path}`, {
      next: { revalidate, tags: ["investors"] }
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch (e) {
    console.error("API error:", e);
    return null; // page renders empty instead of crashing the build
  }
}
