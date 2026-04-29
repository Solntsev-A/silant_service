import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import MaintenanceTable from "../components/MaintenanceTable";
import ClaimTable from "../components/ClaimTable";
import MaintenanceFilterPanel from "../components/MaintenanceFilterPanel";
import "./MachinePage.css";
import ClaimFilterPanel from "../components/ClaimFilterPanel";
import Modal from "../components/Modal";

export default function MachinePage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [machine, setMachine] = useState(null);
  const [maintenance, setMaintenance] = useState([]);
  const [claims, setClaims] = useState([]);

  const [tab, setTab] = useState("info");
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalTitle, setModalTitle] = useState("");

  const [maintenanceFilters, setMaintenanceFilters] = useState({
    maintenance_type: "",
    service_company: "",
    machine_serial: "",
  });

  const [maintenanceOrdering, setMaintenanceOrdering] = useState("-date");

  const [claimFilters, setClaimFilters] = useState({
    failure_node: "",
    repair_method: "",
    service_company: "",
  });
  const [claimOrdering, setClaimOrdering] = useState("-failure_date");

  useEffect(() => {
    api
      .get(`machines/${id}/`)
      .then((res) => setMachine(res.data))
      .catch((err) => console.log(err));
    api
      .get(`maintenance/?machine=${id}`)
      .then((res) => {
        const data = res.data.results || res.data;
        setMaintenance(data);
      })
      .catch((err) => console.log(err));

    api
      .get(`claims/?machine=${id}`)
      .then((res) => {
        const data = res.data.results || res.data;
        setClaims(data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const filteredMaintenance = maintenance
    .filter((item) => {
      if (
        maintenanceFilters.maintenance_type &&
        String(item.maintenance_type?.id) !==
          String(maintenanceFilters.maintenance_type)
      ) {
        return false;
      }
      if (
        maintenanceFilters.service_company &&
        String(item.service_company?.id) !==
          String(maintenanceFilters.service_company)
      ) {
        return false;
      }
      if (
        maintenanceFilters.machine_serial &&
        !item.machine?.serial_number
          ?.toLowerCase()
          .includes(maintenanceFilters.machine_serial.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return maintenanceOrdering === "-date" ? dateB - dateA : dateA - dateB;
    });

  const filteredClaims = claims
    .filter((item) => {
      if (
        claimFilters.failure_node &&
        String(item.failure_node?.id) !== String(claimFilters.failure_node)
      )
        return false;

      if (
        claimFilters.repair_method &&
        String(item.repair_method?.id) !== String(claimFilters.repair_method)
      )
        return false;

      if (
        claimFilters.service_company &&
        String(item.service_company?.id) !==
          String(claimFilters.service_company)
      )
        return false;

      return true;
    })
    .sort((a, b) => {
      const dateA = new Date(a.failure_date);
      const dateB = new Date(b.failure_date);
      return claimOrdering === "-failure_date" ? dateB - dateA : dateA - dateB;
    });

  if (!machine) return <p>Загрузка...</p>;

  return (
    <div className="container">
      <button className="back-button" onClick={() => navigate("/main")}>
        ← Назад к списку техники
      </button>

      <h2>Машина: {machine.serial_number}</h2>

      <div className="tabs">
        <button
          className={tab === "info" ? "tab active" : "tab"}
          onClick={() => setTab("info")}
        >
          Технические данные
        </button>
        <button
          className={tab === "maintenance" ? "tab active" : "tab"}
          onClick={() => setTab("maintenance")}
        >
          ТО
        </button>
        <button
          className={tab === "claims" ? "tab active" : "tab"}
          onClick={() => setTab("claims")}
        >
          Рекламации
        </button>
      </div>

      <div className="tab-content">
        {tab === "info" && (
          <div className="machine-info">
            <div className="info-group">
              <h3 className="info-group-title">Основные данные</h3>

              <div className="info-row">
                <span className="info-label">Зав. № машины</span>
                <span className="info-value">{machine.serial_number}</span>
              </div>

              <div className="info-row">
                <span className="info-label">Модель техники</span>
                <span
                  className="info-value info-value--link"
                  onClick={() => {
                    setSelectedItem(machine.technique_model);
                    setModalTitle("Модель техники");
                  }}
                >
                  {machine.technique_model?.name}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Модель двигателя</span>
                <span
                  className="info-value info-value--link"
                  onClick={() => {
                    setSelectedItem(machine.engine_model);
                    setModalTitle("Модель двигателя");
                  }}
                >
                  {machine.engine_model?.name}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Зав. № двигателя</span>
                <span className="info-value">
                  {machine.engine_serial_number}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Модель трансмиссии</span>
                <span
                  className="info-value info-value--link"
                  onClick={() => {
                    setSelectedItem(machine.transmission_model);
                    setModalTitle("Модель трансмиссии");
                  }}
                >
                  {machine.transmission_model?.name}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Зав. № трансмиссии</span>
                <span className="info-value">
                  {machine.transmission_serial_number}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Модель ведущего моста</span>
                <span
                  className="info-value info-value--link"
                  onClick={() => {
                    setSelectedItem(machine.drive_axle_model);
                    setModalTitle("Модель ведущего моста");
                  }}
                >
                  {machine.drive_axle_model?.name}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Зав. № ведущего моста</span>
                <span className="info-value">
                  {machine.drive_axle_serial_number}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Модель управляемого моста</span>
                <span
                  className="info-value info-value--link"
                  onClick={() => {
                    setSelectedItem(machine.steering_axle_model);
                    setModalTitle("Модель управляемого моста");
                  }}
                >
                  {machine.steering_axle_model?.name}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Зав. № управляемого моста</span>
                <span className="info-value">
                  {machine.steering_axle_serial_number}
                </span>
              </div>
            </div>

            <div className="info-group">
              <h3 className="info-group-title">Поставка</h3>

              <div className="info-row">
                <span className="info-label">Договор поставки №</span>
                <span className="info-value">{machine.supply_contract}</span>
              </div>

              <div className="info-row">
                <span className="info-label">Дата отгрузки</span>
                <span className="info-value">
                  {machine.shipment_date
                    ? new Date(machine.shipment_date).toLocaleDateString()
                    : "—"}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Грузополучатель</span>
                <span className="info-value">{machine.consignee}</span>
              </div>

              <div className="info-row">
                <span className="info-label">
                  Адрес поставки (эксплуатации)
                </span>
                <span className="info-value">{machine.delivery_address}</span>
              </div>

              <div className="info-row">
                <span className="info-label">Комплектация (доп. опции)</span>
                <span className="info-value">{machine.equipment || "—"}</span>
              </div>
            </div>

            <div className="info-group">
              <h3 className="info-group-title">Стороны</h3>

              <div className="info-row">
                <span className="info-label">Клиент</span>
                <span className="info-value">
                  {machine.client
                    ? `${machine.client.first_name} ${machine.client.last_name}`.trim() ||
                      machine.client.username
                    : "—"}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">Сервисная компания</span>
                <span
                  className="info-value info-value--link"
                  onClick={() => {
                    setSelectedItem(machine.service_company);
                    setModalTitle("Сервисная компания");
                  }}
                >
                  {machine.service_company?.name || "—"}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === "maintenance" && (
          <>
            <MaintenanceFilterPanel
              filters={maintenanceFilters}
              setFilters={setMaintenanceFilters}
              showMachineSerial={false}
            />
            <MaintenanceTable
              maintenance={filteredMaintenance}
              ordering={maintenanceOrdering}
              setOrdering={setMaintenanceOrdering}
            />
          </>
        )}

        {tab === "claims" && (
          <>
            <ClaimFilterPanel
              filters={claimFilters}
              setFilters={setClaimFilters}
              showMachineSerial={false}
            />
            <ClaimTable
              data={filteredClaims}
              ordering={claimOrdering}
              setOrdering={setClaimOrdering}
            />
          </>
        )}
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
