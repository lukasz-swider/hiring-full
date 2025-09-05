import { memo } from "react";
import type { GithubUser } from "../types";
import UserCard from "./UserCard";

/**
 * Props for the UserList component.
 */
interface Props {
  /** Array of GitHub users to display */
  users: GithubUser[];
  /** Whether the cards are in edit mode, showing selection checkboxes */
  editMode: boolean;
}

/**
 * UserList component renders a grid of UserCards.
 *
 * Features:
 * - Displays a UserCard for each GitHub user
 * - Shows a fallback message if no users are available
 *
 * @param props Component props
 * @returns JSX element containing a grid of UserCards
 */
function UserList({ users, editMode }: Props) {
  return (
    <div className="user-grid">
      {users.map((user) => (
        <div key={user.id} className="user-grid__item">
          <UserCard user={user} editMode={editMode} />
        </div>
      ))}
    </div>
  );
}

export default memo(UserList);
