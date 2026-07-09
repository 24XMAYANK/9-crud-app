import { useRef } from "react";
import Input from "./Input";
import Button from "./Button";

function SearchBar({ search, setSearch }) {
  const searchRef = useRef();

  const focusSearch = () => {
    searchRef.current.focus();
  };

  return (
    <div className="search-box">
      <Input
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        inputRef={searchRef}
      />

      <Button
        text="Focus Search"
        onClick={focusSearch}
      />
    </div>
  );
}

export default SearchBar;