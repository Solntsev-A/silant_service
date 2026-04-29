import api from "../services/api";
import "./FilterPanel.css";
import { useEffect, useState } from "react";

export default function FilterPanel({ filters, setFilters }) {
  const [techniqueOptions, setTechniqueOptions] = useState([]);
  const [engineOptions, setEngineOptions] = useState([]);
  const [transmissionOptions, setTransmissionOptions] = useState([]);
  const [driveAxleOptions, setDriveAxleOptions] = useState([]);
  const [steeringAxleOptions, setSteeringAxleOptions] = useState([]);

  useEffect(() => {
    api
      .get("technique-models/")
      .then((res) => setTechniqueOptions(res.data.results || res.data));

    api
      .get("engine-models/")
      .then((res) => setEngineOptions(res.data.results || res.data));

    api
      .get("transmission-models/")
      .then((res) => setTransmissionOptions(res.data.results || res.data));

    api
      .get("drive-axle-models/")
      .then((res) => setDriveAxleOptions(res.data.results || res.data));

    api
      .get("steering-axle-models/")
      .then((res) => setSteeringAxleOptions(res.data.results || res.data));
  }, []);

  return (
    <div className="filters">
      <select
        value={filters.technique_model}
        onChange={(e) =>
          setFilters({ ...filters, technique_model: e.target.value })
        }
      >
        <option value="">Модель техники</option>
        {techniqueOptions.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.engine_model}
        onChange={(e) =>
          setFilters({ ...filters, engine_model: e.target.value })
        }
      >
        <option value="">Двигатель</option>
        {engineOptions.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.transmission_model}
        onChange={(e) =>
          setFilters({ ...filters, transmission_model: e.target.value })
        }
      >
        <option value="">Трансмиссия</option>
        {transmissionOptions.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.drive_axle_model}
        onChange={(e) =>
          setFilters({ ...filters, drive_axle_model: e.target.value })
        }
      >
        <option value="">Ведущий мост</option>
        {driveAxleOptions.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      <select
        value={filters.steering_axle_model}
        onChange={(e) =>
          setFilters({ ...filters, steering_axle_model: e.target.value })
        }
      >
        <option value="">Управляемый мост</option>
        {steeringAxleOptions.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      <button
        onClick={() =>
          setFilters({
            technique_model: "",
            engine_model: "",
            transmission_model: "",
            drive_axle_model: "",
            steering_axle_model: "",
          })
        }
      >
        Сбросить
      </button>
    </div>
  );
}
