import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import RoleGate from "./RoleGate";
import { api } from "../api/educationApi";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let alive = true;
    async function load() {
      if (!user?.token) return;
      try {
        const res = await api.myNotifications();
        const list = res?.data || [];
        const count = list.filter((n) => !n.readStatus).length;
        if (alive) setUnread(count);
      } catch {
        // ignore
      }
    }
    load();
    const t = setInterval(load, 15000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [user?.token]);

  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link to={user?.token ? "/dashboard" : "/login"} className="font-bold text-lg">
          Education App
        </Link>

        {user?.token && (
          <nav className="flex items-center gap-3 text-sm">
            <Link className="hover:underline" to="/dashboard">Dashboard</Link>
            <RoleGate allow={["ADMIN", "TEACHER", "STUDENT", "PARENT"]}>
              <Link className="hover:underline" to="/">Batches</Link>
            </RoleGate>
            <RoleGate allow={["ADMIN", "TEACHER"]}>
              <Link className="hover:underline" to="/students">Students</Link>
              <Link className="hover:underline" to="/enrollments">Enroll</Link>
              <Link className="hover:underline" to="/attendances">Attendance</Link>
              <Link className="hover:underline" to="/fees">Fees</Link>
            </RoleGate>

            <RoleGate allow={["PARENT"]}>
              <Link className="hover:underline" to="/parent/payments">Payments</Link>
            </RoleGate>

            <RoleGate allow={["ADMIN"]}>
              <Link className="hover:underline" to="/admin/payments-audit">Payment Audit</Link>
            </RoleGate>

            <RoleGate allow={["ADMIN", "TEACHER"]}>
              <Link className="hover:underline" to="/homework/create">Add Homework</Link>
            </RoleGate>
          </nav>
        )}

        <div className="ml-auto flex items-center gap-3">
          {user?.token ? (
            <>
              <Link to="/notifications" className="relative inline-flex items-center justify-center rounded-lg border px-3 py-1.5 text-sm hover:bg-slate-50">
                Notifications
                {unread > 0 && (
                  <span className="ml-2 rounded-full bg-red-600 text-white text-xs px-2 py-0.5">
                    {unread}
                  </span>
                )}
              </Link>

              <div className="text-xs text-slate-600 hidden sm:block">
                {user.email} <span className="text-slate-400">({user.role})</span>
              </div>
              <button
                className="rounded-lg bg-slate-900 text-white px-3 py-1.5 text-sm hover:bg-slate-800"
                onClick={() => {
                  logout();
                  nav("/login");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link className="rounded-lg bg-slate-900 text-white px-3 py-1.5 text-sm" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
