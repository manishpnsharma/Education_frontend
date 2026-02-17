import { useEffect, useMemo, useState } from "react";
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

function Select(props) {
  return (
    <select
      {...props}
      className={
        "w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200 bg-white " +
        (props.className || "")
      }
    />
  );
}

export default function Fees() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState({
    studentId: "",
    month: "",
    amount: "",
    dueDate: "",
  });

  const load = async () => {
    setErr("");
    setBusy(true);
    try {
      const [sRes, fRes] = await Promise.all([api.getStudents(), api.getFees()]);
      setStudents(sRes.data || []);
      setFees(fRes.data || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load fees");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return fees;
    return fees.filter((f) =>
      [
        f.studentName,
        String(f.studentId),
        f.month,
        String(f.amount),
        f.status,
        f.dueDate,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(s)
    );
  }, [fees, q]);

  const create = async () => {
    setErr("");
    if (!form.studentId) return setErr("Select student");
    if (!form.month.trim()) return setErr("Month is required");
    if (!form.amount) return setErr("Amount is required");
    if (!form.dueDate) return setErr("Due date is required");

    setBusy(true);
    try {
      await api.createFee({
        studentId: Number(form.studentId),
        month: form.month,
        amount: Number(form.amount),
        dueDate: form.dueDate,
      });
      setForm({ studentId: "", month: "", amount: "", dueDate: "" });
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Create fee failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="text-2xl font-bold">Fees</div>
      <div className="text-sm text-slate-500 mt-1">
        Admin/Teacher can create monthly fees. Parents will pay from their portal.
      </div>

      <div className="grid gap-4 mt-5 md:grid-cols-3">
        <Card>
          <div className="font-semibold">Create Fee</div>
          {err && (
            <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
              {err}
            </div>
          )}

          <div className="mt-4 space-y-3">
            <div>
              <div className="text-xs font-medium text-slate-600">Student</div>
              <Select
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              >
                <option value="">Select student...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (Grade {s.grade})
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-600">Month</div>
              <Input
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                placeholder="Feb-2026"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs font-medium text-slate-600">Amount</div>
                <Input
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="1000"
                />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-600">Due Date</div>
                <Input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                />
              </div>
            </div>

            <button
              className="rounded-xl bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-800 disabled:opacity-60"
              disabled={busy}
              onClick={create}
            >
              {busy ? "Saving..." : "Create Fee"}
            </button>
          </div>
        </Card>

        <Card className="md:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="font-semibold">All Fees</div>
            <div className="w-full sm:w-72">
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b">
                  <th className="py-2 pr-3">Student</th>
                  <th className="py-2 pr-3">Month</th>
                  <th className="py-2 pr-3">Amount</th>
                  <th className="py-2 pr-3">Due</th>
                  <th className="py-2 pr-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((f) => (
                  <tr key={f.id} className="border-b hover:bg-slate-50">
                    <td className="py-2 pr-3 font-medium">
                      {f.studentName} <span className="text-slate-400">#{f.studentId}</span>
                    </td>
                    <td className="py-2 pr-3">{f.month}</td>
                    <td className="py-2 pr-3">₹ {f.amount}</td>
                    <td className="py-2 pr-3">{f.dueDate}</td>
                    <td className="py-2 pr-3">
                      <span
                        className={
                          "inline-flex items-center rounded-full px-2 py-0.5 text-xs border " +
                          (f.status === "PAID"
                            ? "bg-green-50 text-green-700 border-green-100"
                            : "bg-yellow-50 text-yellow-800 border-yellow-100")
                        }
                      >
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {!busy && filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">
                      No fees found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
