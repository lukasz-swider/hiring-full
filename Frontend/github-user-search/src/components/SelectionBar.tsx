import type { GithubUser } from "../types";
import { useUserContext } from "../context/useUserContext";

interface Props {
  /** Array of GitHub users to display and manage */
  users: GithubUser[];
  /** State setter to update the users array */
  setUsers: (users: GithubUser[]) => void;
  /** Flag indicating whether edit mode is active */
  editMode: boolean;
  /** State setter to toggle edit mode */
  setEditMode: (value: boolean) => void;
}

/**
 * SelectionBar component provides controls for bulk actions on GitHub users.
 *
 * Features:
 * - Toggle edit mode
 * - Select all / clear selection
 * - Duplicate selected users with unique IDs
 * - Delete selected users
 *
 * This component relies on the UserContext for selection state management.
 */
export default function SelectionBar({
  users,
  setUsers,
  editMode,
  setEditMode,
}: Props) {
  const { selectedIds, selectAll, clearAll, selectedCount } = useUserContext();

  const handleDelete = () => {
    setUsers(users.filter((u) => !selectedIds.includes(u.id)));
    clearAll();
  };

  const handleDuplicate = () => {
    const duplicates = users
      .filter((u) => selectedIds.includes(u.id))
      .map((u) => ({ ...u, id: Date.now() + Math.random() }));

    setUsers([...users, ...duplicates]);
    clearAll();
  };

  const allSelected = users.length > 0 && selectedIds.length === users.length;

  return (
    <div className="selection-bar">
      {/* Toggle Edit Mode */}
      <div className="selection-bar__toggle">
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={editMode}
            onChange={() => setEditMode(!editMode)}
            className="toggle-switch__checkbox"
            aria-checked={editMode}
            role="switch"
          />
          <span className="toggle-switch__slider" />
        </label>
        <span className="toggle-switch__label">
          {editMode ? "Edit Mode" : "View Mode"}
        </span>
      </div>

      {editMode && (
        <>
          <input
            type="checkbox"
            checked={allSelected}
            onChange={() => (allSelected ? clearAll() : selectAll(users))}
            className="selection-bar__checkbox"
          />
          <span className="selection-bar__info">{selectedCount} selected</span>

          <div className="selection-bar__actions">
            <button
              className="button button--duplicate"
              onClick={handleDuplicate}
              disabled={!selectedCount}
            >
              Duplicate
            </button>
            <button
              className="button button--delete"
              onClick={handleDelete}
              disabled={!selectedCount}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
