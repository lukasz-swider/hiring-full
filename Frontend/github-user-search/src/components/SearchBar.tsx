import { useState } from "react";

/**
 * Props for the SearchBar component.
 * @property onSearch Callback triggered on input change with the search term.
 */
interface Props {
  onSearch: (term: string) => void;
}

/**
 * SearchBar component for filtering users.
 *
 * @param onSearch Function called when the input value changes.
 * @returns JSX element rendering a styled search input.
 */
export default function SearchBar({ onSearch }: Props) {
  const [input, setInput] = useState("");

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search users..."
        className="search-bar__input"
        value={input}
        onChange={(e) => {
          const val = e.target.value;
          setInput(val);
          onSearch(val);
        }}
      />
    </div>
  );
}
