import { useNavigate } from "react-router-dom";
import "./MaintenanceTable.css";
import Modal from "./Modal";
import { useState } from "react";

export default function MaintenanceTable({
  maintenance,
  ordering,
  setOrdering,
  onEdit,
}) {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalTitle, setModalTitle] = useState("");

  if (!maintenance || maintenance.length === 0) {
    return <p>Нет данных по ТО</p>;
  }

  return (
    <>
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Зав. № машины</th>
              <th>Вид ТО</th>
              <th
                onClick={() =>
                  setOrdering(ordering === "date" ? "-date" : "date")
                }
                style={{ cursor: "pointer" }}
              >
                Дата проведения {ordering === "date" ? "↑" : "↓"}
              </th>
              <th>Наработка, м/час</th>
              <th>№ заказ-наряда</th>
              <th>Дата заказ-наряда</th>
              <th>Организация</th>
              {onEdit && <th></th>}
            </tr>
          </thead>

          <tbody>
            {maintenance.map((item) => (
              <tr key={item.id}>
                <td
                  className="clickable"
                  onClick={() => navigate(`/machines/${item.machine?.id}`)}
                >
                  {item.machine?.serial_number}
                </td>

                <td
                  className="clickable"
                  onClick={() => {
                    setSelectedItem(item.maintenance_type);
                    setModalTitle("Вид ТО");
                  }}
                >
                  {item.maintenance_type?.name}
                </td>

                <td>
                  {item.date ? new Date(item.date).toLocaleDateString() : "—"}
                </td>
                <td>{item.operating_time}</td>
                <td>{item.order_number}</td>
                <td>
                  {item.order_date
                    ? new Date(item.order_date).toLocaleDateString()
                    : "—"}
                </td>
                <td>{item.service_company?.name}</td>

                {onEdit && (
                  <td>
                    <button className="edit-btn" onClick={() => onEdit(item)}>
                      Изменить
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={modalTitle}
      >
        {selectedItem && (
          <div>
            <p>
              <b>Название:</b> {selectedItem.name}
            </p>
            {selectedItem.description && (
              <p>
                <b>Описание:</b> {selectedItem.description}
              </p>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
