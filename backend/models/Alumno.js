const mongoose = require("mongoose");

const AlumnoSchema = new mongoose.Schema({
  nombre: String,
  matricula: String,
  materia: String,
  nrc: String,
});

module.exports = mongoose.model("Alumno", AlumnoSchema);
