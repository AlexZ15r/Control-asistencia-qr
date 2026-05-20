import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

export default function Login() {
  const [matricula, setMatricula] = useState("");

  const [nrc, setNrc] = useState("");

  const navigate = useNavigate();

  const entrar = async () => {
    const res = await axios.get("http://localhost:3000/api/alumnos");

    const alumno = res.data.find(
      (a) => a.matricula === matricula && a.nrc === nrc,
    );

    if (!alumno) {
      alert("Alumno no encontrado");

      return;
    }

    localStorage.setItem("alumno", JSON.stringify(alumno));

    navigate("/qr");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: 300,
        margin: "100px auto",
      }}
    >
      <h1>Login</h1>

      <input
        placeholder="Matricula"
        value={matricula}
        onChange={(e) => setMatricula(e.target.value)}
      />

      <input
        placeholder="NRC"
        value={nrc}
        onChange={(e) => setNrc(e.target.value)}
      />

      <button onClick={entrar}>Entrar</button>
    </div>
  );
}
