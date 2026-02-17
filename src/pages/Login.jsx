import { useState } from "react";
import { useNavigate ,useLocation} from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("admin@admin.com");
  const [password, setPassword] = useState("admin@admin.com");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr("");

    try {
      await login(email, password);
      nav("/dashboard");
    } catch (e2) {
      setErr(e2?.response?.data?.error || "Login failed");
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Login</h2>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      <form onSubmit={submit}>
        <label>Email</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="email" id="user_email" name="user_email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br /><br />
               
        <label>Password</label>
        <input style={{ width: "100%", padding: 10, marginTop: 6 }} type="password"  id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <br /><br />
        <button style={{ padding: "10px 14px" }}>Login</button>
      </form>
    </div>
  );
}