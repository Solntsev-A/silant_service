import "./MachineTable.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "./Modal";

export default function MachineTable({
  machines,
  ordering,
  setOrdering,
  onEdit,
}) {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalTitle, setModalTitle] = useState("");
  return (
    <div className="table table-container">
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Зав. №</th>
              <th>Модель техники</th>
              <th>Модель двигателя</th>
              <th>Зав. № двигателя</th>
              <th>Модель трансмиссии</th>
              <th>Зав. № трансмиссии</th>
              <th>Модель ведущего моста</th>
              <th>Зав. № ведущего моста</th>
              <th>Модель управляемого моста</th>
              <th>Зав. № управляемого моста</th>
              <th
                onClick={() =>
                  setOrdering(
                    ordering === "shipment_date"
                      ? "-shipment_date"
                      : "shipment_date",
                  )
                }
                style={{ cursor: "pointer" }}
              >
                Дата отгрузки {ordering === "shipment_date" && "↑"}
                {ordering === "-shipment_date" && "↓"}
              </th>
              <th>Грузополучатель</th>
              <th>Адрес поставки</th>
              <th>Комплектация</th>
              <th>Сервисная компания</th>
              {onEdit && <th></th>}
            </tr>
          </thead>

          <tbody>
            {machines.length === 0 ? (
              <tr>
                <td colSpan="6">Нет данных</td>
              </tr>
            ) : (
              machines?.map((m) => (
                <tr key={m.id}>
                  <td
                    className="clickable"
                    onClick={() => navigate(`/machines/${m.id}`)}
                  >
                    {m.serial_number}
                  </td>

                  <td
                    style={{
                      color: "#163e6c",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => {
                      setSelectedItem(m.technique_model);
                      setModalTitle("Модель техники");
                    }}
                  >
                    {m.technique_model?.name}
                  </td>

                  <td
                    style={{
                      color: "#163e6c",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => {
                      setSelectedItem(m.engine_model);
                      setModalTitle("Модель двигателя");
                    }}
                  >
                    {m.engine_model?.name}
                  </td>
                  <td>{m.engine_serial_number}</td>

                  <td
                    style={{
                      color: "#163e6c",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => {
                      setSelectedItem(m.transmission_model);
                      setModalTitle("Модель трансмиссии");
                    }}
                  >
                    {m.transmission_model?.name}
                  </td>
                  <td>{m.transmission_serial_number}</td>

                  <td
                    style={{
                      color: "#163e6c",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => {
                      setSelectedItem(m.drive_axle_model);
                      setModalTitle("Модель ведущего моста");
                    }}
                  >
                    {m.drive_axle_model?.name}
                  </td>
                  <td>{m.drive_axle_serial_number}</td>

                  <td
                    style={{
                      color: "#163e6c",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => {
                      setSelectedItem(m.steering_axle_model);
                      setModalTitle("Модель управляемого моста");
                    }}
                  >
                    {m.steering_axle_model?.name}
                  </td>
                  <td>{m.steering_axle_serial_number}</td>

                  <td>{new Date(m.shipment_date).toLocaleDateString()}</td>
                  <td>{m.consignee}</td>
                  <td>{m.delivery_address}</td>
                  <td>{m.equipment}</td>
                  <td>{m.service_company?.name}</td>
                  {onEdit && (
                    <td>
                      <button
                        className="edit-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(m);
                        }}
                      >
                        Изменить
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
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
    </div>
  );
}
