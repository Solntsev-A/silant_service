import { useNavigate } from "react-router-dom";
import "./MaintenanceTable.css";
import Modal from "./Modal";
import { useState } from "react";

export default function ClaimTable({ data, ordering, setOrdering, onEdit }) {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalTitle, setModalTitle] = useState("");

  if (!data || data.length === 0) {
    return <p>Нет данных по рекламациям</p>;
  }

  return (
    <>
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Зав. № машины</th>
              <th
                onClick={() =>
                  setOrdering(
                    ordering === "failure_date"
                      ? "-failure_date"
                      : "failure_date",
                  )
                }
                style={{ cursor: "pointer" }}
              >
                Дата отказа {ordering === "failure_date" ? "↑" : "↓"}
              </th>
              <th>Наработка, м/час</th>
              <th>Узел отказа</th>
              <th>Описание отказа</th>
              <th>Способ восстановления</th>
              <th>Используемые запчасти</th>
              <th>Дата восстановления</th>
              <th>Время простоя</th>
              <th>Сервисная компания</th>
              {onEdit && <th></th>}
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td
                  className="clickable"
                  onClick={() => navigate(`/machines/${item.machine?.id}`)}
                >
                  {item.machine?.serial_number}
                </td>

                <td>
                  {item.failure_date
                    ? new Date(item.failure_date).toLocaleDateString()
                    : "—"}
                </td>
                <td>{item.operating_time}</td>

                <td
                  className="clickable"
                  onClick={() => {
                    setSelectedItem(item.failure_node);
                    setModalTitle("Узел отказа");
                  }}
                >
                  {item.failure_node?.name}
                </td>

                <td>{item.description}</td>

                <td
                  className="clickable"
                  onClick={() => {
                    setSelectedItem(item.repair_method);
                    setModalTitle("Способ восстановления");
                  }}
                >
                  {item.repair_method?.name}
                </td>

                <td>{item.spare_parts || "—"}</td>
                <td>
                  {item.recovery_date
                    ? new Date(item.recovery_date).toLocaleDateString()
                    : "—"}
                </td>
                <td>{item.downtime ?? "—"}</td>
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
