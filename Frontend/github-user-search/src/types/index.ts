/**
 * Represents a GitHub user.
 */
export interface GithubUser {
  /** The username/login of the user */
  login: string;
  /** Unique GitHub ID */
  id: number;
  /** URL to the user's avatar image */
  avatar_url: string;
  /** URL to the user's GitHub profile page */
  html_url: string;
  /** Type of account (e.g., "User" or "Organization") */
  type: string;
}

/**
 * Response returned by GitHub's user search API.
 */
export interface GithubSearchResponse {
  /** Total number of users matching the search */
  total_count: number;
  /** Whether the results are complete or truncated */
  incomplete_results: boolean;
  /** Array of user items returned by the search */
  items: GithubUser[];
}
