import { useEffect, useState } from "react";
import { useGithubSearch } from "./hooks/useGithubSearch";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import SelectionBar from "./components/SelectionBar";
import { UserProvider } from "./context/UserContext";
import { useUserContext } from "./context/useUserContext";
import type { GithubUser } from "./types";

/**
 * AppContent is the main component responsible for managing the GitHub user search workflow.
 * It handles search input, debouncing, fetching data, local state management,
 * and rendering of child components (SearchBar, SelectionBar, UserList).
 */
function AppContent() {
  /** State for the current search input */
  const [searchTerm, setSearchTerm] = useState("");

  /** Local state for users fetched from GitHub */
  const [localUsers, setLocalUsers] = useState<GithubUser[]>([]);

  /** State for toggling edit mode in the user list */
  const [editMode, setEditMode] = useState(false);

  /** Debounced value of the search term to reduce API calls */
  const debounced = useDebouncedValue(searchTerm);

  /** GitHub search hook providing data, loading status, and errors */
  const { data, loading, error } = useGithubSearch(debounced);

  /** User context providing utility functions such as clearing selections */
  const { clearAll } = useUserContext();

  /**
   * Updates the localUsers state whenever new data is fetched from GitHub
   * and clears any existing selections.
   */
  useEffect(() => {
    setLocalUsers(data);
    clearAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  return (
    <div className="app-container">
      <div className="header">
        <h1>GitHub User Search</h1>
      </div>

      <SearchBar onSearch={setSearchTerm} />

      {loading && <p className="app__msg app__msg--loading">Loading...</p>}
      {error && <p className="app__msg app__msg--error">{error}</p>}

      {!loading && !error && searchTerm && localUsers.length > 0 && (
        <>
          <SelectionBar
            users={localUsers}
            setUsers={setLocalUsers}
            editMode={editMode}
            setEditMode={setEditMode}
          />
          <UserList users={localUsers} editMode={editMode} />
        </>
      )}
    </div>
  );
}

/**
 * App is the root component that wraps the main content with UserProvider.
 * This ensures that all child components have access to the user context.
 */
export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}
