export function readStorage(key, fallbackValue = null) {
  if (typeof window === "undefined") return fallbackValue;

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue === null ? fallbackValue : JSON.parse(storedValue);
  } catch {
    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private browsing or when browser quota is reached.
  }
}

export function removeStorage(key) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore unavailable browser storage and keep the in-memory UI usable.
  }
}
