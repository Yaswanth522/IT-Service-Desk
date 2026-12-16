import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Headset } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    login(email.trim());
  }

  return (
    <div className="login">
      <form className="login__card" onSubmit={handleSubmit}>
        <span className="brand__mark brand__mark--lg"><Headset size={26} /></span>
        <h1>IT Service Desk</h1>
        <p className="muted">Sign in with your work account</p>

        <label className="field">
          <span>Work email</span>
          <input
            type="email"
            required
            autoComplete="username"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button className="btn btn--primary btn--block" type="submit">Sign in</button>
        <p className="login__hint muted">Demo: any email and password will work.</p>
      </form>
    </div>
  );
}
