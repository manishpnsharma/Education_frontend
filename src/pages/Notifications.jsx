import { useEffect, useState } from "react";
import { api } from "../api/educationApi";

function Card({ children }) {
  return <div className="rounded-2xl border bg-white p-4 shadow-sm">{children}</div>;
}

export default function Notifications() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      const res = await api.myNotifications();
      setRows(res.data || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load notifications");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    try {
      await api.markNotificationRead(id);
      await load();
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="text-2xl font-bold">Notifications</div>
      <div className="text-sm text-slate-500 mt-1">Payment received / fee overdue updates.</div>

      {err && (
        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
          {err}
        </div>
      )}

      <div className="grid gap-3 mt-5">
        {rows.map((n) => (
          <Card key={n.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold flex items-center gap-2">
                  {n.title}
                  {!n.readStatus && (
                    <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs px-2 py-0.5">
                      New
                    </span>
                  )}
                </div>
                <div className="text-sm text-slate-600 mt-1">{n.message}</div>
                <div className="text-xs text-slate-400 mt-2">{n.createdAt}</div>
              </div>
              {!n.readStatus && (
                <button
                  className="rounded-xl border px-3 py-1.5 text-sm hover:bg-slate-50"
                  onClick={() => markRead(n.id)}
                >
                  Mark read
                </button>
              )}
            </div>
          </Card>
        ))}

        {rows.length === 0 && (
          <Card>
            <div className="text-sm text-slate-500">No notifications yet.</div>
          </Card>
        )}
      </div>
    </div>
  );
}
