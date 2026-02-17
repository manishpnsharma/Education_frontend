import { useEffect, useState } from "react";
import { api } from "../api/educationApi";
import RoleGate from "../components/RoleGate";
import { Link } from "react-router-dom";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const res = await api.getStudents();
      setStudents(res.data);
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to load students (needs token + ADMIN/TEACHER)");
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Students</h2>

      <RoleGate allow={["ADMIN"]}>
        <Link to="/admin/create-student">+ Create Student</Link>
      </RoleGate>

      <br /><br />
      <button onClick={load}>Refresh</button>

      {err && <p style={{ color: "crimson" }}>{err}</p>}

      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
        {students.map((s) => (
          <div key={s.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
            <b>{s.name}</b>
            <div>Grade: {s.grade}</div>
            <div>Parent: {s.parentEmail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}