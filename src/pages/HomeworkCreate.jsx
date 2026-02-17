import { useEffect, useState } from "react";
import { api } from "../api/educationApi";

export default function HomeworkCreate() {
  const [batches, setBatches] = useState([]);
  const [batchId, setBatchId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.getBatches().then((r) => setBatches(r.data)).catch(() => {});
  }, []);

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    try {
      await api.createHomework({
        batchId: Number(batchId),
        title,
        description,
        dueDate: dueDate || null,
      });
      setMsg("✅ Homework created");
      setTitle(""); setDescription(""); setDueDate("");
    } catch (e2) {
      setMsg(e2?.response?.data?.error || "Failed (TEACHER/ADMIN token required)");
    }
  }

  return (
    <div style={{ padding: 20, maxWidth: 520 }}>
      <h2>Add Homework</h2>
      {msg && <p>{msg}</p>}

      <form onSubmit={submit}>
        <label>Batch</label>
        <select value={batchId} onChange={(e) => setBatchId(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6 }}>
          <option value="">Select Batch</option>
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <br /><br />

        <label>Title</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} value={title} onChange={(e) => setTitle(e.target.value)} />
        <br /><br />

        <label>Description</label>
        <textarea style={{ width: "100%", padding: 10, marginTop: 6 }} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
        <br /><br />

        <label>Due Date</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <br /><br />

        <button disabled={!batchId || !title}>Create</button>
      </form>
    </div>
  );
}