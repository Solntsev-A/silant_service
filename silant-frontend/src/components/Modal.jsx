import "./Modal.css";
import { useEffect } from "react";
import getModelIcon from "../utils/getModelIcon";

export default function Modal({ isOpen, onClose, title, children }) {
  const icon = getModelIcon(title);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {icon && <img src={icon} alt={title} className="modal-icon" />}

          <div className="modal-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
