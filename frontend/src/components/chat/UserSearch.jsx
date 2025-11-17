import { useState } from "react";
import { useFriendStore } from "../../store/friendStore";

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const loadUsers = useFriendStore((s) => s.loadUsers);

  const handleSearch = () => {
    loadUsers(query);
  };

  return (
    <div className="flex gap-2 mb-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 border rounded px-2 py-1"
        placeholder="Search users..."
      />
      <button
        onClick={handleSearch}
        className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
      >
        Search
      </button>
    </div>
  );
}
