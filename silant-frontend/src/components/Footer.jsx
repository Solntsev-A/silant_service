import "./Footer.css";
import telega from "../assets/telegram.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-contacts">
          <a href="tel:+78352201209">+7-8352-20-12-09</a>
          <a href="https://t.me/Silant_chzsa" target="_blank" rel="noreferrer">
            <img className="footer__social" src={telega} alt="Telegram" />
          </a>
        </div>

        <div>Мой Силант 2022</div>
      </div>
    </footer>
  );
}
