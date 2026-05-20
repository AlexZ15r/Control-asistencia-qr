const mongoose = require("mongoose");

const AsistenciaSchema = new mongoose.Schema({
  alumnoId: String,
  nombreAlumno: String,
  matricula: String,
  materia: String,
  nrc: String,
  fecha: String,
  hora: String,
});

module.exports = mongoose.model("Asistencia", AsistenciaSchema);
