import { useEffect, useState } from "react";
import api from "../services/api";
import MachineTable from "../components/MachineTable";

export default function Dashboard() {
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    api
      .get("machines/")
      .then((res) => {
        setMachines(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h2 style={{ padding: "20px" }}>
        Информация о комплектации и технических характеристиках Вашей техники.
      </h2>
      <MachineTable machines={machines} />
    </div>
  );
}
