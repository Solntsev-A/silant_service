import { useNavigate } from "react-router-dom";
import "./Header.css";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.svg";

export default function Header() {
  const navigate = useNavigate();
  const isAuth = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img className="logo_main" src={logo} alt="Логотип силант" />
          </Link>
        </div>

        <div className="contacts">+7-8352-20-12-09, telegram</div>

        {isAuth ? (
          <button className="header-button" onClick={handleLogout}>
            Выйти
          </button>
        ) : (
          <button className="header-button" onClick={() => navigate("/login")}>
            Авторизация
          </button>
        )}
      </div>
      <p className="subtitle">Электронная сервисная книжка "Мой Силант"</p>
    </header>
  );
}
