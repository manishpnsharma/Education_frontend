import { useEffect, useState } from "react";
import { api } from "../api/educationApi";
import { Link } from "react-router-dom";

export default function Batches() {
  const [batches, setBatches] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setErr(""); setLoading(true);
    try {
      const res = await api.getBatches();
      setBatches(res.data);
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to load batches");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>All Batches</h2>
      <button onClick={load} style={{ marginBottom: 12 }}>Refresh</button>
      {loading && <p>Loading...</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}

      <div style={{ display: "grid", gap: 12 }}>
        {batches.map((b) => (
          <div key={b.id} style={{ border: "1px solid #ddd", padding: 14, borderRadius: 8 }}>
            <h3 style={{ margin: 0 }}>{b.name}</h3>
            <p style={{ margin: "6px 0" }}><b>Subject:</b> {b.subject} | <b>Grade:</b> {b.grade}</p>
            <p style={{ margin: "6px 0" }}><b>Teacher:</b> {b.teacherEmail || "-"} | <b>Timings:</b> {b.timings || "-"}</p>
            <Link to={`/batchs/${b.id}`}>Open</Link>
          </div>
        ))}
      </div>
    </div>
  );
}