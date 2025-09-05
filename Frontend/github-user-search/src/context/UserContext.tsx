import { createContext, useState, type ReactNode } from "react";
import type { GithubUser } from "../types";

/**
 * Shape of the UserContext state and actions.
 */
export interface UserContextType {
  /** IDs of selected users */
  selectedIds: number[];
  /** Toggle selection of a user by ID */
  toggle: (id: number) => void;
  /** Select all users in a given list */
  selectAll: (users: GithubUser[]) => void;
  /** Clear all selections */
  clearAll: () => void;
  /** Check if a user is selected */
  isSelected: (id: number) => boolean;
  /** Number of selected users */
  selectedCount: number;
}

/**
 * React context to manage selected GitHub users.
 */
// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

/**
 * Provider component for UserContext.
 *
 * @param children React nodes that will have access to the context.
 */
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggle = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectAll = (users: GithubUser[]) =>
    setSelectedIds(users.map((u) => u.id));

  const clearAll = () => setSelectedIds([]);

  const isSelected = (id: number) => selectedIds.includes(id);

  return (
    <UserContext.Provider
      value={{
        selectedIds,
        toggle,
        selectAll,
        clearAll,
        isSelected,
        selectedCount: selectedIds.length,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
