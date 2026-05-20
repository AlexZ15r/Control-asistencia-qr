import { QRCodeCanvas } from "qrcode.react";

import { useNavigate } from "react-router-dom";

export default function QR() {
  const alumno = JSON.parse(localStorage.getItem("alumno"));

  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("alumno");

    navigate("/");
  };

  const estiloBoton = {
    backgroundColor: "rgb(168, 38, 255)",
    color: "white",
    padding: "14px 20px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "18px",
    width: "250px",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        marginTop: 50,
      }}
    >
      <h1>QR Asistencia</h1>

      <QRCodeCanvas value={JSON.stringify(alumno)} size={250} />

      <div
        style={{
          textAlign: "center",
        }}
      >
        <h3>{alumno.nombre}</h3>

        <p>Matricula: {alumno.matricula}</p>

        <p>Materia: {alumno.materia}</p>

        <p>NRC: {alumno.nrc}</p>
      </div>

      <button onClick={() => navigate("/asistencias")} style={estiloBoton}>
        Consultar Asistencias
      </button>

      <button onClick={cerrarSesion} style={estiloBoton}>
        Cerrar Sesion
      </button>
    </div>
  );
}
