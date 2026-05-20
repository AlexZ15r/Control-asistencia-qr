import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import QR from "./pages/QR";
import Asistencias from "./pages/Asistencias";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/qr" element={<QR />} />

        <Route path="/asistencias" element={<Asistencias />} />
      </Routes>
    </BrowserRouter>
  );
}
