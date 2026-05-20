import { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

export default function Asistencias() {
  const [asistencias, setAsistencias] = useState([]);

  const alumno = JSON.parse(localStorage.getItem("alumno"));

  const navigate = useNavigate();

  const obtener = async () => {
    const res = await axios.get(
      `http://localhost:3000/api/asistencias/${alumno.matricula}`,
    );

    setAsistencias(res.data);
  };

  useEffect(() => {
    obtener();
  }, []);

  return (
    <div
      style={{
        width: 500,
        margin: "50px auto",
      }}
    >
      <button
        onClick={() => navigate("/qr")}
        style={{
          backgroundColor: "rgb(168, 38, 255)",
          color: "white",
          padding: "14px 20px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "18px",
          marginBottom: "20px",
        }}
      >
        Regresar
      </button>

      <h2>Historial de Asistencias</h2>

      {asistencias.map((a) => (
        <div
          key={a._id}
          style={{
            border: "1px solid gray",

            padding: 10,

            marginBottom: 10,
          }}
        >
          <p>
            Materia: {a.materia} NRC: {a.nrc}
          </p>

          <p>
            Fecha: {a.fecha} Hora: {a.hora}
          </p>
        </div>
      ))}
    </div>
  );
}
