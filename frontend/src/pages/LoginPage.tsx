import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../services/api";

import "../styles/login.css";

export default function LoginPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        user,
        password,
      });

      if (res.data.success) {
        navigate("/dashboard");
      }

    } catch (error) {
      setMsg("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Sign in</h1>

        <input
          className="input"
          placeholder="User"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="button"
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="message">{msg}</p>

      </div>

    </div>
  );
}