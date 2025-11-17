import { useEffect } from "react";
import { useFriendStore } from "../../store/friendStore";

import UserSearch from "./UserSearch";
import PendingRequests from "./PendingRequests";
export default function FriendList() {
  const users = useFriendStore((s) => s.users);
  const friends = useFriendStore((s) => s.friends);
  const pending = useFriendStore((s) => s.pending);
  const loadUsers = useFriendStore((s) => s.loadUsers);
  const loadFriends = useFriendStore((s) => s.loadFriends);
  const loadPending = useFriendStore((s) => s.loadPending);
  const sendRequest = useFriendStore((s) => s.sendRequest);

  useEffect(() => {
    loadUsers();
    loadFriends();
    loadPending();
  }, []);

  console.log(friends);
  return (
    <div className="p-4 border-t mt-4">
      <h3 className="font-semibold mt-3 mb-2">People</h3>
      <UserSearch />
      {users.map((u) => (
        <div
          key={u.id}
          className="flex justify-between p-2 hover:bg-slate-100 rounded"
        >
          <span>{u.username}</span>
          {!friends.find((f) => f.friend.id === u.id) && (
            <button
              onClick={() => sendRequest(u.id)}
              className="text-blue-600 text-sm"
            >
              Add
            </button>
          )}
        </div>
      ))}
      <PendingRequests />
    </div>
  );
}
