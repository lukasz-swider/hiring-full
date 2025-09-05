import type { GithubUser } from "../types";
import { useUserContext } from "../context/useUserContext";
import { memo } from "react";

/**
 * Props for the UserCard component.
 */
interface Props {
  /** GitHub user object to display */
  user: GithubUser;
  /** Whether the card is in edit mode, showing the selection checkbox */
  editMode: boolean;
}

/**
 * UserCard component renders a GitHub user's information in a card format.
 *
 * Features:
 * - Avatar and username display
 * - Checkbox for selection when edit mode is active
 * - Link to the GitHub profile
 *
 * @param props Component props
 * @returns JSX element representing a GitHub user card
 */
function UserCard({ user, editMode }: Props) {
  const { isSelected, toggle } = useUserContext();

  const selected = isSelected(user.id);

  return (
    <div className={`user-card ${selected ? "user-card--selected" : ""}`}>
      {editMode && (
        <input
          type="checkbox"
          checked={selected}
          onChange={() => toggle(user.id)}
          className="user-card__checkbox"
        />
      )}
      <img
        src={user.avatar_url}
        alt={user.login}
        className="user-card__avatar"
      />
      <span className="user-card__login">{user.login}</span>
      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="user-card__view-profile"
      >
        View Profile
      </a>
    </div>
  );
}

export default memo(UserCard);
