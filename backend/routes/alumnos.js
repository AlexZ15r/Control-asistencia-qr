const router = require("express").Router();

const Alumno = require("../models/Alumno");

router.get("/", async (req, res) => {
  const alumnos = await Alumno.find();

  res.json(alumnos);
});

router.post("/", async (req, res) => {
  const { nombre, matricula, materia, nrc } = req.body;

  const existe = await Alumno.findOne({
    nombre,
    matricula,
    materia,
    nrc,
  });

  if (existe) {
    return res.status(400).json({
      mensaje: "El alumno ya existe",
    });
  }

  const nuevoAlumno = new Alumno({
    nombre,
    matricula,
    materia,
    nrc,
  });

  await nuevoAlumno.save();

  res.json(nuevoAlumno);
});

router.put("/:id", async (req, res) => {
  const actualizado = await Alumno.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(actualizado);
});

router.delete("/:id", async (req, res) => {
  await Alumno.findByIdAndDelete(req.params.id);

  res.json({
    mensaje: "Alumno eliminado",
  });
});

module.exports = router;
