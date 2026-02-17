import { useEffect, useState } from "react";
import { api } from "../api/educationApi";

function Card({ children }) {
  return <div className="rounded-2xl border bg-white p-4 shadow-sm">{children}</div>;
}

function Input(props) {
  return (
    <input
      {...props}
      className={
        "w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200 " +
        (props.className || "")
      }
    />
  );
}

export default function AdminPaymentsAudit() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async (query = "") => {
    setErr("");
    try {
      const res = await api.adminPaymentsAudit(query);
      setRows(res.data || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load payments");
    }
  };

  useEffect(() => {
    load("");
  }, []);

  useEffect(() => {
    const t = setTimeout(() => load(q), 350);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="text-2xl font-bold">Payment Audit</div>
      <div className="text-sm text-slate-500 mt-1">Track all payments received from parents.</div>

      {err && (
        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
          {err}
        </div>
      )}

      <Card className="mt-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-semibold">Received Payments</div>
          <div className="w-full sm:w-80">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by parent email..."
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b">
                <th className="py-2 pr-3">ID</th>
                <th className="py-2 pr-3">Paid At</th>
                <th className="py-2 pr-3">Parent</th>
                <th className="py-2 pr-3">Student</th>
                <th className="py-2 pr-3">Month</th>
                <th className="py-2 pr-3">Amount</th>
                <th className="py-2 pr-3">Method</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="border-b hover:bg-slate-50">
                  <td className="py-2 pr-3 font-medium">{p.id}</td>
                  <td className="py-2 pr-3">{p.paidAt}</td>
                  <td className="py-2 pr-3">{p.paidByEmail}</td>
                  <td className="py-2 pr-3">{p.studentName} #{p.studentId}</td>
                  <td className="py-2 pr-3">{p.feeMonth}</td>
                  <td className="py-2 pr-3">₹ {p.amount}</td>
                  <td className="py-2 pr-3">{p.method}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No payments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
