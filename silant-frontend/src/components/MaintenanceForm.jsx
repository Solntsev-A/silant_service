import { useEffect, useState } from "react";
import api from "../services/api";
import useUser from "../hooks/useUser";
import "./Form.css";

export default function MaintenanceForm({
  initialData,
  machineId,
  onSuccess,
  onCancel,
}) {
  const isEdit = !!initialData;
  const user = useUser();

  const [form, setForm] = useState({
    machine: machineId || initialData?.machine?.id || "",
    maintenance_type: initialData?.maintenance_type?.id || "",
    date: initialData?.date || "",
    operating_time: initialData?.operating_time || "",
    order_number: initialData?.order_number || "",
    order_date: initialData?.order_date || "",
    organization: initialData?.organization || "",
    service_company: initialData?.service_company?.id || "",
  });

  const [machines, setMachines] = useState([]);
  const [maintenanceTypes, setMaintenanceTypes] = useState([]);
  const [serviceCompanies, setServiceCompanies] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit && user?.role === "service" && user?.service_company_id) {
      setForm((prev) => ({
        ...prev,
        service_company: String(user.service_company_id),
      }));
    }
  }, [user, isEdit]);

  useEffect(() => {
    if (!machineId) {
      api
        .get("machines/")
        .then((res) => setMachines(res.data.results || res.data));
    }
    api
      .get("maintenance-types/")
      .then((res) => setMaintenanceTypes(res.data.results || res.data));
    api
      .get("service-companies/")
      .then((res) => setServiceCompanies(res.data.results || res.data));
  }, [machineId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.machine || !form.maintenance_type || !form.date) {
      setError("Заполните обязательные поля: Машина, Вид ТО, Дата");
      return;
    }
    try {
      if (isEdit) {
        await api.put(`maintenance/${initialData.id}/`, form);
      } else {
        await api.post("maintenance/", form);
      }
      onSuccess();
    } catch (err) {
      setError("Ошибка при сохранении. Проверьте данные.");
      console.log(err.response);
    }
  };

  const isServiceLocked = !isEdit && user?.role === "service";

  return (
    <div className="form-overlay" onClick={onCancel}>
      <div className="form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h3>{isEdit ? "Редактировать ТО" : "Новое ТО"}</h3>
          <button className="form-close" onClick={onCancel}>
            ✕
          </button>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-body">
          {!machineId && (
            <label className="form-field">
              <span>Машина *</span>
              <select
                name="machine"
                value={form.machine}
                onChange={handleChange}
              >
                <option value="">Выберите машину</option>
                {machines.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.serial_number}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="form-field">
            <span>Вид ТО *</span>
            <select
              name="maintenance_type"
              value={form.maintenance_type}
              onChange={handleChange}
            >
              <option value="">Выберите вид ТО</option>
              {maintenanceTypes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Дата проведения ТО *</span>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </label>

          <label className="form-field">
            <span>Наработка, м/час</span>
            <input
              type="number"
              name="operating_time"
              value={form.operating_time}
              onChange={handleChange}
            />
          </label>

          <label className="form-field">
            <span>№ заказ-наряда</span>
            <input
              type="text"
              name="order_number"
              value={form.order_number}
              onChange={handleChange}
            />
          </label>

          <label className="form-field">
            <span>Дата заказ-наряда</span>
            <input
              type="date"
              name="order_date"
              value={form.order_date}
              onChange={handleChange}
            />
          </label>

          <label className="form-field">
            <span>Организация</span>
            <input
              type="text"
              name="organization"
              value={form.organization}
              onChange={handleChange}
            />
          </label>

          <label className="form-field">
            <span>
              Сервисная компания
              {isServiceLocked && (
                <span className="form-field-hint">
                  {" "}
                  (задаётся автоматически)
                </span>
              )}
            </span>
            <select
              name="service_company"
              value={form.service_company}
              onChange={handleChange}
              disabled={isServiceLocked}
              className={isServiceLocked ? "form-select-locked" : ""}
            >
              <option value="">Выберите компанию</option>
              {serviceCompanies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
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
