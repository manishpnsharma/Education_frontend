import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/educationApi";

export default function BatchDetails() {
  const { id } = useParams();
  const [batch, setBatch] = useState(null);
  const [homework, setHomework] = useState([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const batchesRes = await api.getBatches();
      setBatch(batchesRes.data.find((x) => String(x.id) === String(id)) || null);

      const hwRes = await api.getHomeworkByBatch(id);
      setHomework(hwRes.data);
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to load batch details");
    }
  }

  useEffect(() => { load(); }, [id]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Batch Details</h2>
      {err && <p style={{ color: "crimson" }}>{err}</p>}

      {batch ? (
        <div style={{ border: "1px solid #ddd", padding: 14, borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>{batch.name}</h3>
          <p><b>Subject:</b> {batch.subject} | <b>Grade:</b> {batch.grade}</p>
          <p><b>Teacher:</b> {batch.teacherEmail || "-"} | <b>Timings:</b> {batch.timings || "-"}</p>
        </div>
      ) : <p>Batch not found.</p>}

      <div style={{ marginTop: 18 }}>
        <h3>Homework</h3>
        {homework.length === 0 ? <p>No homework yet.</p> : (
          <div style={{ display: "grid", gap: 10 }}>
            {homework.map((h) => (
              <div key={h.id} style={{ border: "1px solid #eee", padding: 12, borderRadius: 8 }}>
                <b>{h.title}</b>
                <div style={{ fontSize: 14, color: "#444" }}>{h.description}</div>
                <div style={{ fontSize: 13, color: "#666" }}>Due: {h.dueDate || "N/A"}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}