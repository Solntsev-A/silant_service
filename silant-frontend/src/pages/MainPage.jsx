import { useEffect, useState } from "react";
import api from "../services/api";
import MachineTable from "../components/MachineTable";
import "./MainPage.css";
import FilterPanel from "../components/FilterPanel";
import MaintenanceTable from "../components/MaintenanceTable";
import MaintenanceFilterPanel from "../components/MaintenanceFilterPanel";
import ClaimTable from "../components/ClaimTable";
import ClaimFilterPanel from "../components/ClaimFilterPanel";
import useUser from "../hooks/useUser";
import MaintenanceForm from "../components/MaintenanceForm";
import ClaimForm from "../components/ClaimForm";
import MachineForm from "../components/MachineForm";

export default function MainPage() {
  const [machines, setMachines] = useState([]);
  const [activeTab, setActiveTab] = useState("machines");
  const [ordering, setOrdering] = useState("-shipment_date");
  const [filters, setFilters] = useState({
    technique_model: "",
    engine_model: "",
    transmission_model: "",
    drive_axle_model: "",
    steering_axle_model: "",
  });
  const [maintenance, setMaintenance] = useState([]);
  const [maintenanceFilters, setMaintenanceFilters] = useState({
    maintenance_type: "",
    service_company: "",
    machine_serial: "",
  });

  const [maintenanceOrdering, setMaintenanceOrdering] = useState("-date");
  const [claims, setClaims] = useState([]);
  const [claimFilters, setClaimFilters] = useState({
    failure_node: "",
    repair_method: "",
    service_company: "",
    machine_serial: "",
  });
  const [claimOrdering, setClaimOrdering] = useState("-failure_date");
  const user = useUser();
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false);
  const [editingMaintenance, setEditingMaintenance] = useState(null);

  const [showClaimForm, setShowClaimForm] = useState(false);
  const [editingClaim, setEditingClaim] = useState(null);
  const [showMachineForm, setShowMachineForm] = useState(false);
  const [editingMachine, setEditingMachine] = useState(null);
  const reloadMaintenance = () => {
    const params = new URLSearchParams();
    if (maintenanceFilters.maintenance_type)
      params.append("maintenance_type", maintenanceFilters.maintenance_type);
    if (maintenanceFilters.service_company)
      params.append("service_company", maintenanceFilters.service_company);
    if (maintenanceFilters.machine_serial)
      params.append("machine_serial", maintenanceFilters.machine_serial);
    params.append("ordering", maintenanceOrdering);
    api.get(`maintenance/?${params.toString()}`).then((res) => {
      setMaintenance(res.data.results || res.data);
    });
  };

  const reloadClaims = () => {
    const params = new URLSearchParams();
    if (claimFilters.failure_node)
      params.append("failure_node", claimFilters.failure_node);
    if (claimFilters.repair_method)
      params.append("repair_method", claimFilters.repair_method);
    if (claimFilters.service_company)
      params.append("service_company", claimFilters.service_company);
    if (claimFilters.machine_serial)
      params.append("machine_serial", claimFilters.machine_serial);
    params.append("ordering", claimOrdering);
    api.get(`claims/?${params.toString()}`).then((res) => {
      setClaims(res.data.results || res.data);
    });
  };

  const reloadMachines = () => {
    const params = new URLSearchParams({ ordering, ...filters });
    api.get(`machines/?${params.toString()}`).then((res) => {
      setMachines(res.data.results || res.data);
    });
  };

  useEffect(() => {
    const params = new URLSearchParams({
      ordering,
      ...filters,
    });

    api
      .get(`machines/?${params.toString()}`)
      .then((res) => {
        const data = res.data.results || res.data;
        setMachines(data);
      })
      .catch((err) => console.error(err));
  }, [ordering, filters]);

  useEffect(() => {
    reloadMaintenance();
  }, [maintenanceFilters, maintenanceOrdering]);

  useEffect(() => {
    reloadClaims();
  }, [claimFilters, claimOrdering]);

  return (
    <div className="container">
      {user && (
        <div className="user-info">
          <span className="user-role">{user.role_display}:</span>{" "}
          {user.role === "service" && user.company_name
            ? user.company_name
            : `${user.first_name} ${user.last_name}`.trim() || user.username}
        </div>
      )}

      <h2 className="page-title">
        Информация о комплектации и технических характеристиках Вашей техники
      </h2>

      <div className="tabs">
        <button
          className={activeTab === "machines" ? "tab active" : "tab"}
          onClick={() => setActiveTab("machines")}
        >
          Технические данные
        </button>
        <button
          className={activeTab === "maintenance" ? "tab active" : "tab"}
          onClick={() => setActiveTab("maintenance")}
        >
          ТО
        </button>
        <button
          className={activeTab === "claims" ? "tab active" : "tab"}
          onClick={() => setActiveTab("claims")}
        >
          Рекламации
        </button>
      </div>

      {activeTab === "machines" && (
        <>
          {user && user.role === "manager" && (
            <button
              className="button"
              style={{ marginBottom: "12px" }}
              onClick={() => {
                setEditingMachine(null);
                setShowMachineForm(true);
              }}
            >
              + Новая машина
            </button>
          )}
          <FilterPanel filters={filters} setFilters={setFilters} />
          <MachineTable
            machines={machines}
            ordering={ordering}
            setOrdering={setOrdering}
            onEdit={
              user && user.role === "manager"
                ? (item) => {
                    setEditingMachine(item);
                    setShowMachineForm(true);
                  }
                : null
            }
          />
        </>
      )}

      {activeTab === "maintenance" && (
        <>
          {user && ["client", "service", "manager"].includes(user.role) && (
            <button
              className="button"
              style={{ marginBottom: "12px" }}
              onClick={() => {
                setEditingMaintenance(null);
                setShowMaintenanceForm(true);
              }}
            >
              + Новое ТО
            </button>
          )}
          <MaintenanceFilterPanel
            filters={maintenanceFilters}
            setFilters={setMaintenanceFilters}
          />

          <MaintenanceTable
            maintenance={maintenance}
            ordering={maintenanceOrdering}
            setOrdering={setMaintenanceOrdering}
            onEdit={
              user && ["service", "manager"].includes(user.role)
                ? (item) => {
                    setEditingMaintenance(item);
                    setShowMaintenanceForm(true);
                  }
                : null
            }
          />
        </>
      )}

      {activeTab === "claims" && (
        <>
          {user && ["service", "manager"].includes(user.role) && (
            <button
              className="button"
              style={{ marginBottom: "12px" }}
              onClick={() => {
                setEditingClaim(null);
                setShowClaimForm(true);
              }}
            >
              + Новая рекламация
            </button>
          )}
          <ClaimFilterPanel
            filters={claimFilters}
            setFilters={setClaimFilters}
          />
          <ClaimTable
            data={claims}
            ordering={claimOrdering}
            setOrdering={setClaimOrdering}
            onEdit={
              user && user.role === "manager"
                ? (item) => {
                    setEditingClaim(item);
                    setShowClaimForm(true);
                  }
                : null
            }
          />
        </>
      )}

      {showMachineForm && (
        <MachineForm
          initialData={editingMachine}
          onSuccess={() => {
            setShowMachineForm(false);
            setEditingMachine(null);
            reloadMachines();
          }}
          onCancel={() => {
            setShowMachineForm(false);
            setEditingMachine(null);
          }}
        />
      )}

      {showMaintenanceForm && (
        <MaintenanceForm
          initialData={editingMaintenance}
          onSuccess={() => {
            setShowMaintenanceForm(false);
            setEditingMaintenance(null);
            reloadMaintenance();
          }}
          onCancel={() => {
            setShowMaintenanceForm(false);
            setEditingMaintenance(null);
          }}
        />
      )}

      {showClaimForm && (
        <ClaimForm
          initialData={editingClaim}
          onSuccess={() => {
            setShowClaimForm(false);
            setEditingClaim(null);
            reloadClaims();
          }}
          onCancel={() => {
            setShowClaimForm(false);
            setEditingClaim(null);
          }}
        />
      )}
    </div>
  );
}
