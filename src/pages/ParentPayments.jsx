import { useEffect, useState } from "react";
import { api } from "../api/educationApi";

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>{children}</div>;
}

export default function ParentPayments() {
  const [fees, setFees] = useState([]);
  const [busyId, setBusyId] = useState(null);
  const [err, setErr] = useState("");

  const load = async () => {
    setErr("");
    try {
      const res = await api.parentMyFees();
      setFees(res.data || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load fees");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const pay = async (feeId) => {
    setBusyId(feeId);
    setErr("");
    try {
      await api.parentPayFee(feeId);
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Payment failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="text-2xl font-bold">Payments</div>
      <div className="text-sm text-slate-500 mt-1">Pay monthly fees for your child.</div>

      {err && (
        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
          {err}
        </div>
      )}

      <div className="grid gap-3 mt-5">
        {fees.map((f) => (
          <Card key={f.id} className="flex items-center justify-between gap-3">
            <div>
              <div className="font-semibold">
                {f.studentName} <span className="text-slate-400">• {f.month}</span>
              </div>
              <div className="text-sm text-slate-500">Due: {f.dueDate} • ₹ {f.amount}</div>
            </div>

            {f.status === "PAID" ? (
              <span className="inline-flex items-center rounded-full px-3 py-1 text-xs border bg-green-50 text-green-700 border-green-100">
                Paid ✅
              </span>
            ) : (
              <button
                className="rounded-xl bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-800 disabled:opacity-60"
                onClick={() => pay(f.id)}
                disabled={busyId === f.id}
              >
                {busyId === f.id ? "Paying..." : "Pay Now"}
              </button>
            )}
          </Card>
        ))}

        {fees.length === 0 && (
          <Card>
            <div className="text-sm text-slate-500">No fees found for your account.</div>
          </Card>
        )}
      </div>
    </div>
  );
}
