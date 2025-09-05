import { useContext } from "react";
import { UserContext, type UserContextType } from "./UserContext";

/**
 * Custom hook to access UserContext safely.
 *
 * @throws If used outside a UserProvider.
 * @returns The UserContext state and actions.
 */
export const useUserContext = (): UserContextType => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUserContext must be used inside UserProvider");
  return ctx;
};
