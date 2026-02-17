import RoleGate from "../components/RoleGate";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <p><b>Email:</b> {user?.email}</p>
      <p><b>Role:</b> {user?.role}</p>

      <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
        <Link to="/">View Batches</Link>
        <Link to="/students">View Students</Link>
        <Link to="/enrollments">✅ Enroll Student into Batch</Link>
        <Link to="/attendance">✅ Attendance</Link>

        <RoleGate allow={["ADMIN"]}>
          <Link to="/admin/create-student">🟦 Admin: Create Student</Link>
          <Link to="/admin/create-batch">🟦 Admin: Create Batch</Link>
        </RoleGate>

        <RoleGate allow={["ADMIN", "TEACHER"]}>
          <Link to="/homeworks">🟩 Teacher/Admin: Add Homework</Link>
        </RoleGate>
      </div>
    </div>
  );
}