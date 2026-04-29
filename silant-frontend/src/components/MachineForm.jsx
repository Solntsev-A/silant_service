import { useEffect, useState } from "react";
import api from "../services/api";
import "./Form.css";

export default function MachineForm({ initialData, onSuccess, onCancel }) {
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    serial_number: initialData?.serial_number || "",
    technique_model: initialData?.technique_model?.id || "",
    engine_model: initialData?.engine_model?.id || "",
    engine_serial_number: initialData?.engine_serial_number || "",
    transmission_model: initialData?.transmission_model?.id || "",
    transmission_serial_number: initialData?.transmission_serial_number || "",
    drive_axle_model: initialData?.drive_axle_model?.id || "",
    drive_axle_serial_number: initialData?.drive_axle_serial_number || "",
    steering_axle_model: initialData?.steering_axle_model?.id || "",
    steering_axle_serial_number: initialData?.steering_axle_serial_number || "",
    supply_contract: initialData?.supply_contract || "",
    shipment_date: initialData?.shipment_date || "",
    consignee: initialData?.consignee || "",
    delivery_address: initialData?.delivery_address || "",
    equipment: initialData?.equipment || "",
    client: initialData?.client?.id || "",
    service_company: initialData?.service_company?.id || "",
  });

  const [techniqueModels, setTechniqueModels] = useState([]);
  const [engineModels, setEngineModels] = useState([]);
  const [transmissionModels, setTransmissionModels] = useState([]);
  const [driveAxleModels, setDriveAxleModels] = useState([]);
  const [steeringAxleModels, setSteeringAxleModels] = useState([]);
  const [serviceCompanies, setServiceCompanies] = useState([]);
  const [clients, setClients] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("technique-models/")
      .then((res) => setTechniqueModels(res.data.results || res.data));
    api
      .get("engine-models/")
      .then((res) => setEngineModels(res.data.results || res.data));
    api
      .get("transmission-models/")
      .then((res) => setTransmissionModels(res.data.results || res.data));
    api
      .get("drive-axle-models/")
      .then((res) => setDriveAxleModels(res.data.results || res.data));
    api
      .get("steering-axle-models/")
      .then((res) => setSteeringAxleModels(res.data.results || res.data));
    api
      .get("service-companies/")
      .then((res) => setServiceCompanies(res.data.results || res.data));
    api
      .get("clients/")
      .then((res) => setClients(res.data.results || res.data))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.serial_number || !form.technique_model || !form.shipment_date) {
      setError(
        "Заполните обязательные поля: Зав. №, Модель техники, Дата отгрузки",
      );
      return;
    }
    try {
      if (isEdit) {
        await api.put(`machines/${initialData.id}/`, form);
      } else {
        await api.post("machines/", form);
      }
      onSuccess();
    } catch (err) {
      const detail =
        err.response?.data?.serial_number?.[0] ||
        "Ошибка при сохранении. Проверьте данные.";
      setError(detail);
      console.log(err.response);
    }
  };

  const renderSelect = (label, name, options, required = false) => (
    <label className="form-field">
      <span>
        {label}
        {required && " *"}
      </span>
      <select name={name} value={form[name]} onChange={handleChange}>
        <option value="">Выберите...</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
          </option>
        ))}
      </select>
    </label>
  );

  const renderInput = (label, name, type = "text", required = false) => (
    <label className="form-field">
      <span>
        {label}
        {required && " *"}
      </span>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
      />
    </label>
  );

  return (
    <div className="form-overlay" onClick={onCancel}>
      <div className="form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h3>{isEdit ? "Редактировать машину" : "Новая машина"}</h3>
          <button className="form-close" onClick={onCancel}>
            ✕
          </button>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-body">
          {renderInput("Зав. № машины *", "serial_number", "text", true)}
          {renderSelect(
            "Модель техники *",
            "technique_model",
            techniqueModels,
            true,
          )}
          {renderSelect("Модель двигателя", "engine_model", engineModels)}
          {renderInput("Зав. № двигателя", "engine_serial_number")}
          {renderSelect(
            "Модель трансмиссии",
            "transmission_model",
            transmissionModels,
          )}
          {renderInput("Зав. № трансмиссии", "transmission_serial_number")}
          {renderSelect(
            "Модель ведущего моста",
            "drive_axle_model",
            driveAxleModels,
          )}
          {renderInput("Зав. № ведущего моста", "drive_axle_serial_number")}
          {renderSelect(
            "Модель управляемого моста",
            "steering_axle_model",
            steeringAxleModels,
          )}
          {renderInput(
            "Зав. № управляемого моста",
            "steering_axle_serial_number",
          )}
          {renderInput("Договор поставки №", "supply_contract")}
          {renderInput("Дата отгрузки *", "shipment_date", "date", true)}
          {renderInput("Грузополучатель", "consignee")}
          {renderInput("Адрес поставки", "delivery_address")}

          <label className="form-field">
            <span>Комплектация (доп. опции)</span>
            <textarea
              name="equipment"
              value={form.equipment}
              onChange={handleChange}
              rows={3}
            />
          </label>

          <label className="form-field">
            <span>Клиент</span>
            <select name="client" value={form.client} onChange={handleChange}>
              <option value="">Выберите клиента</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.first_name && c.last_name
                    ? `${c.first_name} ${c.last_name}`
                    : c.username}
                </option>
              ))}
            </select>
          </label>

          {renderSelect(
            "Сервисная компания",
            "service_company",
            serviceCompanies,
          )}
        </div>

        <div className="form-footer">
          <button className="form-btn-cancel" onClick={onCancel}>
            Отмена
          </button>
          <button className="form-btn-save" onClick={handleSubmit}>
            {isEdit ? "Сохранить" : "Создать"}
          </button>
        </div>
      </div>
    </div>
  );
}
