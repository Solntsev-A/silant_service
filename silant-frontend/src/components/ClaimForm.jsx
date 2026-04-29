import { useEffect, useState } from "react";
import api from "../services/api";
import useUser from "../hooks/useUser";
import "./Form.css";

export default function ClaimForm({
  initialData,
  machineId,
  onSuccess,
  onCancel,
}) {
  const isEdit = !!initialData;
  const user = useUser();

  const [form, setForm] = useState({
    machine: machineId || initialData?.machine?.id || "",
    failure_date: initialData?.failure_date || "",
    operating_time: initialData?.operating_time || "",
    failure_node: initialData?.failure_node?.id || "",
    description: initialData?.description || "",
    repair_method: initialData?.repair_method?.id || "",
    spare_parts: initialData?.spare_parts || "",
    recovery_date: initialData?.recovery_date || "",
    service_company: initialData?.service_company?.id || "",
  });

  const [machines, setMachines] = useState([]);
  const [failureNodes, setFailureNodes] = useState([]);
  const [repairMethods, setRepairMethods] = useState([]);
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
      .get("failure-nodes/")
      .then((res) => setFailureNodes(res.data.results || res.data));
    api
      .get("repair-methods/")
      .then((res) => setRepairMethods(res.data.results || res.data));
    api
      .get("service-companies/")
      .then((res) => setServiceCompanies(res.data.results || res.data));
  }, [machineId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.machine || !form.failure_date || !form.failure_node) {
      setError("Заполните обязательные поля: Машина, Дата отказа, Узел отказа");
      return;
    }
    try {
      if (isEdit) {
        await api.put(`claims/${initialData.id}/`, form);
      } else {
        await api.post("claims/", form);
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
          <h3>{isEdit ? "Редактировать рекламацию" : "Новая рекламация"}</h3>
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
            <span>Дата отказа *</span>
            <input
              type="date"
              name="failure_date"
              value={form.failure_date}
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
            <span>Узел отказа *</span>
            <select
              name="failure_node"
              value={form.failure_node}
              onChange={handleChange}
            >
              <option value="">Выберите узел</option>
              {failureNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Описание отказа</span>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
            />
          </label>

          <label className="form-field">
            <span>Способ восстановления</span>
            <select
              name="repair_method"
              value={form.repair_method}
              onChange={handleChange}
            >
              <option value="">Выберите способ</option>
              {repairMethods.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Используемые запчасти</span>
            <input
              type="text"
              name="spare_parts"
              value={form.spare_parts}
              onChange={handleChange}
            />
          </label>

          <label className="form-field">
            <span>Дата восстановления</span>
            <input
              type="date"
              name="recovery_date"
              value={form.recovery_date}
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
