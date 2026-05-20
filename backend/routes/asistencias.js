const router = require("express").Router();
const Asistencia = require("../models/Asistencia");

router.post("/", async (req, res) => {
  const fechaActual = new Date();

  const asistencia = new Asistencia({
    ...req.body,
    fecha: fechaActual.toLocaleDateString(),
    hora: fechaActual.toLocaleTimeString(),
  });

  await asistencia.save();

  res.json(asistencia);
});

router.get("/:matricula", async (req, res) => {
  const asistencias = await Asistencia.find({
    matricula: req.params.matricula,
  }).sort({ _id: -1 });

  res.json(asistencias);
});

module.exports = router;
