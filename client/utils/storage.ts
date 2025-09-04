const KEY = "jobs.tracker.items";

export function loadJobs<T>(): T | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function saveJobs<T>(data: T) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function clearJobs() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
