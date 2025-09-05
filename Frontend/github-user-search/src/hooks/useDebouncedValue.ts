import { useEffect, useState } from "react";

/**
 * Returns a debounced value that updates after a delay.
 *
 * Useful to prevent frequent updates, e.g., for search inputs.
 *
 * @template T - Type of the value.
 * @param value The value to debounce.
 * @param delay Delay in milliseconds (default: 500ms).
 * @returns The debounced value.
 */
export function useDebouncedValue<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debounced;
}
