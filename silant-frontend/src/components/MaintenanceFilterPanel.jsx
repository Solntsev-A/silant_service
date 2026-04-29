import { useEffect, useState } from "react";
import api from "../services/api";
import "./FilterPanel.css";

export default function MaintenanceFilterPanel({
  filters,
  setFilters,
  showMachineSerial = true,
}) {
  const [maintenanceTypes, setMaintenanceTypes] = useState([]);
  const [serviceCompanies, setServiceCompanies] = useState([]);

  useEffect(() => {
    api.get("maintenance/").then((res) => {
      const data = res.data.results || res.data;

      const uniqueMaintenanceTypes = [
        ...new Map(
          data
            .filter((item) => item.maintenance_type)
            .map((item) => [item.maintenance_type.id, item.maintenance_type]),
        ).values(),
      ];

      const uniqueServiceCompanies = [
        ...new Map(
          data
            .filter((item) => item.service_company)
            .map((item) => [item.service_company.id, item.service_company]),
        ).values(),
      ];

      setMaintenanceTypes(uniqueMaintenanceTypes);
      setServiceCompanies(uniqueServiceCompanies);
    });
  }, []);

  return (
    <div className="filters">
      <select
        value={filters.maintenance_type}
        onChange={(e) =>
          setFilters({
            ...filters,
            maintenance_type: e.target.value,
          })
        }
      >
        <option value="">Вид ТО</option>
        {maintenanceTypes.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.service_company}
        onChange={(e) =>
          setFilters({
            ...filters,
            service_company: e.target.value,
          })
        }
      >
        <option value="">Сервисная компания</option>
        {serviceCompanies.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      {showMachineSerial && (
        <input
          type="text"
          placeholder="Зав. № машины"
          value={filters.machine_serial}
          onChange={(e) =>
            setFilters({
              ...filters,
              machine_serial: e.target.value,
            })
          }
        />
      )}

      <button
        onClick={() =>
          setFilters({
            maintenance_type: "",
            service_company: "",
            ...(showMachineSerial && { machine_serial: "" }),
          })
        }
      >
        Сбросить
      </button>
    </div>
  );
}
