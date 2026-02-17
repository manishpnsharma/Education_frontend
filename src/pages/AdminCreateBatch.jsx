import { useState } from "react";
import { api } from "../api/educationApi";

export default function AdminCreateBatch() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("Math");
  const [grade, setGrade] = useState(3);
  const [teacherUserId, setTeacherUserId] = useState(2);
  const [timings, setTimings] = useState("Mon-Wed-Fri 6pm");
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const res = await api.createBatch({
        name,
        subject,
        grade: Number(grade),
        teacherUserId: Number(teacherUserId),
        timings,
      });
      setMsg(`✅ Created batch: ${res.data.name} (id=${res.data.id})`);
      setName("");
    } catch (e2) {
      setMsg(e2?.response?.data?.error || "Failed (ADMIN token required)");
    }
  }

  return (
    <div style={{ padding: 20, maxWidth: 520 }}>
      <h2>Admin: Create Batch</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={submit}>
        <label>Name</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} value={name} onChange={(e) => setName(e.target.value)} />
        <br /><br />
        <label>Subject</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} value={subject} onChange={(e) => setSubject(e.target.value)} />
        <br /><br />
        <label>Grade</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="number" value={grade} onChange={(e) => setGrade(e.target.value)} />
        <br /><br />
        <label>Teacher User ID</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="number" value={teacherUserId} onChange={(e) => setTeacherUserId(e.target.value)} />
        <br /><br />
        <label>Timings</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} value={timings} onChange={(e) => setTimings(e.target.value)} />
        <br /><br />
        <button>Create</button>
      </form>
    </div>
  );
}