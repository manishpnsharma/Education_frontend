import { useState } from "react";
import { api } from "../api/educationApi";

export default function AdminCreateStudent() {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(3);
  const [parentUserId, setParentUserId] = useState(1);
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      const res = await api.createStudent({ name, grade: Number(grade), parentUserId: Number(parentUserId) });
      setMsg(`✅ Created student: ${res.data.name} (id=${res.data.id})`);
      setName("");
    } catch (e2) {
      setMsg(e2?.response?.data?.error || "Failed (ADMIN token required)");
    }
  }

  return (
    <div style={{ padding: 20, maxWidth: 520 }}>
      <h2>Admin: Create Student</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={submit}>
        <label>Name</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} value={name} onChange={(e) => setName(e.target.value)} />
        <br /><br />
        <label>Grade</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="number" value={grade} onChange={(e) => setGrade(e.target.value)} />
        <br /><br />
        <label>Parent User ID</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="number" value={parentUserId} onChange={(e) => setParentUserId(e.target.value)} />
        <br /><br />
        <button>Create</button>
      </form>
    </div>
  );
}