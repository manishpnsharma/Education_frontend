import { useEffect, useState } from "react";
import { api } from "../api/educationApi";

export default function Enrollments() {
  const [batches, setBatches] = useState([]);
  const [students, setStudents] = useState([]);
  const [batchId, setBatchId] = useState("");
  const [studentId, setStudentId] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    setMsg("");
    try {
      const [b, s] = await Promise.all([api.getBatches(), api.getStudents()]);
      setBatches(b.data);
      setStudents(s.data);
    } catch (e) {
      setMsg(e?.response?.data?.error || "Failed to load (needs token)");
    }
  }

  useEffect(() => { load(); }, []);

  async function enroll() {
    setMsg("");
    if (!batchId || !studentId) return setMsg("Select batch + student");
    try {
      await api.enroll(batchId, studentId);
      setMsg("✅ Enrolled successfully");
    } catch (e) {
      setMsg(e?.response?.data?.error || "Enroll failed (ADMIN/TEACHER token required)");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Enroll Student into Batch</h2>
      {msg && <p>{msg}</p>}

      <div style={{ display: "grid", gap: 10, maxWidth: 520 }}>
        <select value={batchId} onChange={(e) => setBatchId(e.target.value)} style={{ padding: 10 }}>
          <option value="">Select Batch</option>
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>

        <select value={studentId} onChange={(e) => setStudentId(e.target.value)} style={{ padding: 10 }}>
          <option value="">Select Student</option>
          {students.map((s) => <option key={s.id} value={s.id}>{s.name} (G{s.grade})</option>)}
        </select>

        <button onClick={enroll}>Enroll</button>
        <button onClick={load}>Refresh Lists</button>
      </div>
    </div>
  );
}