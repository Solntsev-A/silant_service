import { useState } from "react";
import api from "../services/api";
import "./Home.css";

export default function Home() {
  const [serial, setSerial] = useState("");
  const [machine, setMachine] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!serial.trim()) return;

    try {
      const res = await api.get(`machines/?serial_number=${serial.trim()}`);
      const data = res.data.results || res.data;

      if (!data || data.length === 0) {
        setError("Машина с таким заводским номером не найдена");
        setMachine(null);
      } else {
        setMachine(data[0]);
        setError("");
      }
    } catch (err) {
      setError("Ошибка при поиске. Попробуйте ещё раз.");
      console.log(err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="page">
      <main className="container">
        <div style={{ padding: "40px" }}>
          <h2>
            Проверь комплектацию и технические характеристики техники Силант
          </h2>

          <div className="search-row">
            <label>Заводской номер:</label>
            <input
              type="text"
              value={serial}
              onChange={(e) => setSerial(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Введите заводской номер"
            />
            <button onClick={handleSearch}>Поиск</button>
          </div>
          {error && <p className="error">{error}</p>}

          {machine && (
            <>
              <h3 className="result-title">
                Информация о комплектации и технических характеристиках
              </h3>
              <div className="table">
                <table className="container-table">
                  <thead>
                    <tr>
                      <th>Зав. № машины</th>
                      <th>Модель техники</th>
                      <th>Модель двигателя</th>
                      <th>Зав. № двигателя</th>
                      <th>Модель трансмиссии</th>
                      <th>Зав. № трансмиссии</th>
                      <th>Модель ведущего моста</th>
                      <th>Зав. № ведущего моста</th>
                      <th>Модель управляемого моста</th>
                      <th>Зав. № управляемого моста</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{machine.serial_number}</td>
                      <td>{machine.technique_model?.name}</td>
                      <td>{machine.engine_model?.name}</td>
                      <td>{machine.engine_serial_number}</td>
                      <td>{machine.transmission_model?.name}</td>
                      <td>{machine.transmission_serial_number}</td>
                      <td>{machine.drive_axle_model?.name}</td>
                      <td>{machine.drive_axle_serial_number}</td>
                      <td>{machine.steering_axle_model?.name}</td>
                      <td>{machine.steering_axle_serial_number}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
