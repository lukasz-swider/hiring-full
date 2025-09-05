import { useState, useEffect, cache } from "react";
import type { GithubUser, GithubSearchResponse } from "../types";

/**
 * Fetch GitHub users matching a query, with React cache.
 *
 * @param query Search string.
 * @returns Array of GitHub users.
 * @throws Error if API fails, query invalid, or no users found.
 */
const fetchGithubUsers = cache(async (query: string): Promise<GithubUser[]> => {
  if (!query) return [];

  const res = await fetch(
    `https://api.github.com/search/users?q=${encodeURIComponent(query)}`
  );

  if (!res.ok) {
    switch (res.status) {
      case 403:
        throw new Error("GitHub API rate limit exceeded. Try again later.");
      case 422:
        throw new Error("Invalid search query.");
      default:
        throw new Error(`Unexpected error: ${res.statusText}`);
    }
  }

  let json: GithubSearchResponse;
  try {
    json = await res.json();
  } catch {
    throw new Error("Failed to parse server response.");
  }

  if (json.total_count === 0 || json.items.length === 0) {
    throw new Error("No users found.");
  }

  return json.items;
});

/**
 * Hook to search GitHub users with loading and error states.
 *
 * @param query Search string.
 * @returns Object containing:
 * - `data`: Array of matching GithubUser.
 * - `loading`: Boolean loading state.
 * - `error`: Error message or null.
 */
export function useGithubSearch(query: string) {
  const [data, setData] = useState<GithubUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) {
      setData([]);
      setError(null);
      return;
    }

    let cancelled = false;

    const loadUsers = async () => {
      setLoading(true);
      setError(null);

      try {
        const users = await fetchGithubUsers(query);
        if (!cancelled) setData(users);
      } catch (err) {
        if (!cancelled) {
          setData([]);
          setError(
            err instanceof Error ? err.message : "An unknown error occurred."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadUsers();

    return () => {
      cancelled = true;
    };
  }, [query]);

  return { data, loading, error };
}
