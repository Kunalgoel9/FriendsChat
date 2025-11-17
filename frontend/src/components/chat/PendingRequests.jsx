import { useEffect } from "react";
import { useFriendStore } from "../../store/friendStore";
import { useAuthStore } from "../../store/authStore";

export default function PendingRequests() {
  const pending = useFriendStore((s) => s.pending);
  const loadPending = useFriendStore((s) => s.loadPending);
  const accept = useFriendStore((s) => s.acceptFriend);
  const reject = useFriendStore((s) => s.rejectFriend);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    loadPending();
  }, []);

  return (
    <div className="mt-4 border-t pt-3">
      <h3 className="font-semibold mb-2">Friend Requests</h3>

      {pending.map((req) => {
        const isReceiver = req.receiver?.id === user?.id;
        const otherUser = isReceiver ? req.sender : req.receiver;
        console.log("otherUser", otherUser);

        return (
          <div
            key={req.id}
            className="flex justify-between p-2 bg-slate-100 rounded mb-1"
          >
            <span>{otherUser?.username}</span>
            {req.status == "accepted" ? (
              <p>Accepted</p>
            ) : (
              <div className="flex gap-2">
                {isReceiver ? (
                  <>
                    <button
                      className="text-green-600 text-sm"
                      onClick={() => accept(req.id)}
                    >
                      Accept
                    </button>
                    <button
                      className="text-red-600 text-sm"
                      onClick={() => reject(req.id)}
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <span className="text-blue-600 text-xs">Pending</span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
