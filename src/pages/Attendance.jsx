import { useEffect, useState } from "react";
import { api } from "../api/educationApi";

export default function Attendance() {
  const [batches, setBatches] = useState([]);
  const [students, setStudents] = useState([]);
  const [batchId, setBatchId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [attendance, setAttendance] = useState([]);
  const [msg, setMsg] = useState("");

  async function loadBase() {
    setMsg("");
    try {
      const [b, s] = await Promise.all([api.getBatches(), api.getStudents()]);
      setBatches(b.data);
      setStudents(s.data);
    } catch (e) {
      setMsg(e?.response?.data?.error || "Failed to load (needs token)");
    }
  }

  useEffect(() => { loadBase(); }, []);

  async function loadAttendance() {
    setMsg("");
    if (!batchId) return setMsg("Select batch first");
    try {
      const res = await api.getAttendanceForBatchDate(batchId, date);
      setAttendance(res.data);
    } catch (e) {
      setMsg(e?.response?.data?.error || "Failed to fetch attendance");
    }
  }

  function getStatus(studentId) {
    const row = attendance.find((a) => String(a.studentId) === String(studentId));
    return row?.status || "NOT_MARKED";
  }

  async function mark(studentId, status) {
    setMsg("");
    try {
      await api.markAttendance({ batchId: Number(batchId), studentId: Number(studentId), date, status });
      await loadAttendance();
    } catch (e) {
      setMsg(e?.response?.data?.error || "Mark failed (TEACHER/ADMIN token required)");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Attendance</h2>
      {msg && <p>{msg}</p>}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
        <select value={batchId} onChange={(e) => setBatchId(e.target.value)} style={{ padding: 10, minWidth: 260 }}>
          <option value="">Select Batch</option>
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: 10 }} />

        <button onClick={loadAttendance}>Load Attendance</button>
      </div>

      <div style={{ fontSize: 13, color: "#555", marginBottom: 10 }}>
        Currently showing <b>all students</b>. (Optional backend endpoint can filter only enrolled students.)
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {students.map((s) => (
          <div key={s.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <div>
                <b>{s.name}</b> (Grade {s.grade})<br />
                <span style={{ fontSize: 13, color: "#666" }}>Status: {getStatus(s.id)}</span>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <button disabled={!batchId} onClick={() => mark(s.id, "PRESENT")}>Present</button>
                <button disabled={!batchId} onClick={() => mark(s.id, "ABSENT")}>Absent</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}