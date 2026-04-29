import { useEffect, useState } from "react";
import api from "../services/api";
import "./FilterPanel.css";

export default function ClaimFilterPanel({
  filters,
  setFilters,
  showMachineSerial = true,
}) {
  const [failureNodes, setFailureNodes] = useState([]);
  const [repairMethods, setRepairMethods] = useState([]);
  const [serviceCompanies, setServiceCompanies] = useState([]);

  useEffect(() => {
    api.get("claims/").then((res) => {
      const data = res.data.results || res.data;

      const uniqueFailureNodes = [
        ...new Map(
          data
            .filter((item) => item.failure_node)
            .map((item) => [item.failure_node.id, item.failure_node]),
        ).values(),
      ];

      const uniqueRepairMethods = [
        ...new Map(
          data
            .filter((item) => item.repair_method)
            .map((item) => [item.repair_method.id, item.repair_method]),
        ).values(),
      ];

      const uniqueServiceCompanies = [
        ...new Map(
          data
            .filter((item) => item.service_company)
            .map((item) => [item.service_company.id, item.service_company]),
        ).values(),
      ];

      setFailureNodes(uniqueFailureNodes);
      setRepairMethods(uniqueRepairMethods);
      setServiceCompanies(uniqueServiceCompanies);
    });
  }, []);

  return (
    <div className="filters">
      <select
        value={filters.failure_node}
        onChange={(e) =>
          setFilters({ ...filters, failure_node: e.target.value })
        }
      >
        <option value="">Узел отказа</option>
        {failureNodes.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.repair_method}
        onChange={(e) =>
          setFilters({ ...filters, repair_method: e.target.value })
        }
      >
        <option value="">Способ восстановления</option>
        {repairMethods.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.service_company}
        onChange={(e) =>
          setFilters({ ...filters, service_company: e.target.value })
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
            setFilters({ ...filters, machine_serial: e.target.value })
          }
        />
      )}

      <button
        onClick={() =>
          setFilters({
            failure_node: "",
            repair_method: "",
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
