import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Введите логин и пароль");
      return;
    }
    try {
      const res = await api.post("token/", { username, password });
      localStorage.setItem("token", res.data.access);
      navigate("/main");
    } catch (err) {
      setError("Неверный логин или пароль");
      console.log(err.response);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Вход в систему</h2>
        <p className="login-subtitle">
          Электронная сервисная книжка «Мой Силант»
        </p>

        {error && <p className="login-error">{error}</p>}

        <div className="login-field">
          <label>Логин</label>
          <input
            className="login-input"
            placeholder="Введите логин"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="login-field">
          <label>Пароль</label>
          <input
            className="login-input"
            type="password"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            onKeyDown={handleKeyDown}
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Войти
        </button>
      </div>
    </div>
  );
}
